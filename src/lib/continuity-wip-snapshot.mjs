import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

const FORMAT_VERSION = 1;
const DEFAULT_MAX_FILE_BYTES = 8 * 1024 * 1024;
const GENERATED_SEGMENTS = new Set([
  ".git",
  ".next",
  ".netlify",
  ".open-next",
  ".turbo",
  ".vercel",
  ".wrangler",
  "build",
  "coverage",
  "dist",
  "node_modules",
  "out",
]);
const SENSITIVE_BASENAMES = new Set([
  "credentials.json",
  "id_ed25519",
  "id_rsa",
  "worker-secret.txt",
]);
const SAFE_PLACEHOLDER_TERMS = [
  "changeme",
  "do-not-upload",
  "dummy",
  "example",
  "fake",
  "placeholder",
  "redacted",
  "synthetic",
  "test",
];
const SECRET_PATTERNS = [
  ["private_key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["aws_access_key", /\bAKIA[0-9A-Z]{16}\b/],
  ["github_token", /\bgh[pousr]_[A-Za-z0-9]{20,}\b/],
  ["openai_key", /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/],
  ["stripe_live_key", /\b(?:sk|rk)_live_[A-Za-z0-9]{16,}\b/],
  ["slack_token", /\bxox[baprs]-[A-Za-z0-9-]{16,}\b/],
  ["supabase_secret", /\bsb_secret_[A-Za-z0-9_-]{16,}\b/],
  ["jwt", /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/],
];

function git(repoRoot, args, { encoding = "utf8", allowFailure = false } = {}) {
  try {
    return execFileSync("git", ["-c", "safe.directory=*", ...args], {
      cwd: repoRoot,
      encoding,
      maxBuffer: 128 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (error) {
    if (allowFailure) return null;
    const detail = String(error.stderr ?? error.message ?? "git command failed").trim();
    throw new Error(`Git command failed (${args.join(" ")}): ${detail.slice(0, 1200)}`);
  }
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

function normalizeRelative(filePath) {
  return filePath.replaceAll("\\", "/").replace(/^\.\//, "");
}

function splitNull(buffer) {
  return buffer.toString("utf8").split("\0").filter(Boolean);
}

function isBinary(buffer) {
  return buffer.subarray(0, Math.min(buffer.length, 8192)).includes(0);
}

function exclusionReason(filePath) {
  const normalized = normalizeRelative(filePath);
  const lower = normalized.toLowerCase();
  const basename = path.posix.basename(lower);
  const segments = lower.split("/");
  if (segments.some((segment) => GENERATED_SEGMENTS.has(segment))) return "generated_or_dependency";
  if (segments[0] === ".eventsible" && segments[1] === "checkpoints") return "checkpoint_output";
  if (basename === ".env" || basename.startsWith(".env.")) return "environment_file";
  if (SENSITIVE_BASENAMES.has(basename)) return "sensitive_filename";
  if (/\.(?:key|pem|p12|pfx|jks|keystore)$/i.test(basename)) return "private_key_or_certificate";
  if (/(?:^|[-_.])(credentials?|secrets?)(?:[-_.]|$)/i.test(basename)) return "credential_or_secret_file";
  return null;
}

function looksLikePlaceholder(value) {
  const lower = value.toLowerCase();
  return lower.includes("${") || SAFE_PLACEHOLDER_TERMS.some((term) => lower.includes(term));
}

export function detectSecrets(text) {
  const findings = [];
  for (const [name, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) findings.push(name);
  }
  const assignment = /(?:^|[\s+"'`])([A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|API_KEY|PRIVATE_KEY)[A-Z0-9_]*)\s*[:=]\s*["']?([^\s"'`,;]{8,})/gm;
  for (const match of text.matchAll(assignment)) {
    if (!looksLikePlaceholder(match[2])) findings.push(`secret_assignment:${match[1]}`);
  }
  return [...new Set(findings)].sort();
}

function sanitizeRemote(remote) {
  const trimmed = remote.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    url.username = "";
    url.password = "";
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return trimmed.replace(/:\/\/[^/@]+@/, "://[redacted]@");
  }
}

async function readTrackedVersion(repoRoot, filePath) {
  const absolute = path.join(repoRoot, filePath);
  if (existsSync(absolute)) return fs.readFile(absolute);
  return git(repoRoot, ["show", `HEAD:${normalizeRelative(filePath)}`], { encoding: null, allowFailure: true });
}

async function inspectCandidate(repoRoot, filePath, maxFileBytes) {
  const normalized = normalizeRelative(filePath);
  const excludedByName = exclusionReason(normalized);
  if (excludedByName) return { path: normalized, excluded: excludedByName };
  const content = await readTrackedVersion(repoRoot, normalized);
  if (!content) return { path: normalized, excluded: "unreadable" };
  if (content.length > maxFileBytes) return { path: normalized, excluded: "file_too_large", bytes: content.length };
  if (isBinary(content)) return { path: normalized, excluded: "binary_requires_external_artifact", bytes: content.length };
  const secrets = detectSecrets(content.toString("utf8"));
  if (secrets.length) return { path: normalized, excluded: "secret_detected", secretRules: secrets };
  return { path: normalized, content };
}

function ensureInside(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

export async function createWipSnapshot({
  repo = process.cwd(),
  output,
  deviceId = process.env.EVENTSIBLE_DEVICE_ID || "unassigned-device",
  task = "",
  summary = "",
  maxFileBytes = DEFAULT_MAX_FILE_BYTES,
  now = new Date(),
} = {}) {
  const repoRoot = git(repo, ["rev-parse", "--show-toplevel"]).trim();
  const baseCommit = git(repoRoot, ["rev-parse", "HEAD"]).trim();
  const branch = git(repoRoot, ["branch", "--show-current"]).trim() || null;
  const remote = sanitizeRemote(git(repoRoot, ["remote", "get-url", "origin"], { allowFailure: true }) ?? "");
  const status = git(repoRoot, ["status", "--short", "--untracked-files=all"]).trim().split(/\r?\n/).filter(Boolean);
  const timestamp = now.toISOString().replaceAll(":", "-");
  const outputRoot = path.resolve(output ?? path.join(repoRoot, ".eventsible", "checkpoints", timestamp));
  if (existsSync(outputRoot)) throw new Error(`Snapshot destination already exists: ${outputRoot}`);

  const modifiedPaths = splitNull(git(repoRoot, ["diff", "--no-renames", "HEAD", "--name-only", "-z"], { encoding: null }));
  const untrackedPaths = splitNull(git(repoRoot, ["ls-files", "--others", "--exclude-standard", "-z"], { encoding: null }));
  const excluded = [];
  const patchParts = [];
  const capturedTracked = [];

  for (const filePath of modifiedPaths) {
    const inspected = await inspectCandidate(repoRoot, filePath, maxFileBytes);
    if (inspected.excluded) {
      excluded.push({ path: inspected.path, reason: inspected.excluded, secretRules: inspected.secretRules ?? undefined, bytes: inspected.bytes ?? undefined });
      continue;
    }
    const patch = git(repoRoot, ["diff", "--no-renames", "--binary", "--full-index", "--no-ext-diff", "HEAD", "--", inspected.path], { encoding: null });
    const patchSecrets = detectSecrets(patch.toString("utf8"));
    if (patchSecrets.length) {
      excluded.push({ path: inspected.path, reason: "secret_detected_in_patch", secretRules: patchSecrets });
      continue;
    }
    if (patch.length) {
      patchParts.push(patch);
      capturedTracked.push(inspected.path);
    }
  }

  const patch = Buffer.concat(patchParts);
  const safeUntracked = [];
  for (const filePath of untrackedPaths) {
    const normalized = normalizeRelative(filePath);
    const reason = exclusionReason(normalized);
    if (reason) {
      excluded.push({ path: normalized, reason });
      continue;
    }
    const absolute = path.join(repoRoot, normalized);
    const stat = await fs.lstat(absolute);
    if (stat.isSymbolicLink()) {
      excluded.push({ path: normalized, reason: "symlink_requires_review" });
      continue;
    }
    if (!stat.isFile()) continue;
    if (stat.size > maxFileBytes) {
      excluded.push({ path: normalized, reason: "file_too_large", bytes: stat.size });
      continue;
    }
    const content = await fs.readFile(absolute);
    if (isBinary(content)) {
      excluded.push({ path: normalized, reason: "binary_requires_external_artifact", bytes: stat.size });
      continue;
    }
    const secrets = detectSecrets(content.toString("utf8"));
    if (secrets.length) {
      excluded.push({ path: normalized, reason: "secret_detected", secretRules: secrets });
      continue;
    }
    safeUntracked.push({ path: normalized, content, mode: stat.mode & 0o777 });
  }

  await fs.mkdir(path.join(outputRoot, "untracked"), { recursive: true });
  const patchPath = path.join(outputRoot, "changes.patch");
  await fs.writeFile(patchPath, patch);
  const untrackedManifest = [];
  for (const file of safeUntracked) {
    const target = path.join(outputRoot, "untracked", file.path);
    if (!ensureInside(path.join(outputRoot, "untracked"), target)) throw new Error(`Unsafe untracked path: ${file.path}`);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, file.content, { mode: file.mode });
    untrackedManifest.push({ path: file.path, bytes: file.content.length, sha256: sha256(file.content), mode: file.mode });
  }

  const patchSha256 = sha256(patch);
  const snapshotId = sha256(JSON.stringify({ baseCommit, patchSha256, untracked: untrackedManifest })).slice(0, 24);
  const manifest = {
    format: "eventsible-wip-snapshot",
    formatVersion: FORMAT_VERSION,
    snapshotId,
    createdAt: now.toISOString(),
    deviceId,
    repository: { rootName: path.basename(repoRoot), remote, branch, baseCommit },
    intent: { task, summary },
    workingTree: {
      dirty: status.length > 0,
      status,
      capturedTracked,
      capturedUntracked: untrackedManifest.map((entry) => entry.path),
      excluded,
    },
    payload: {
      patch: { path: "changes.patch", bytes: patch.length, sha256: patchSha256 },
      untracked: untrackedManifest,
    },
    recovery: {
      safeChangesResumable: true,
      excludedChangesPresent: excluded.length > 0,
      requiresExactBaseCommit: true,
      automaticallyMergesOrDeploys: false,
    },
  };
  await fs.writeFile(path.join(outputRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`, { mode: 0o600 });
  return { outputRoot, manifest };
}

export async function verifyWipSnapshot(snapshotRoot) {
  const root = path.resolve(snapshotRoot);
  const manifest = JSON.parse(await fs.readFile(path.join(root, "manifest.json"), "utf8"));
  if (manifest.format !== "eventsible-wip-snapshot" || manifest.formatVersion !== FORMAT_VERSION) throw new Error("Unsupported WIP snapshot format.");
  const patch = await fs.readFile(path.join(root, manifest.payload.patch.path));
  if (sha256(patch) !== manifest.payload.patch.sha256) throw new Error("WIP patch checksum mismatch.");
  if (detectSecrets(patch.toString("utf8")).length) throw new Error("Secret-like content detected in WIP patch.");
  for (const file of manifest.payload.untracked) {
    const absolute = path.join(root, "untracked", file.path);
    if (!ensureInside(path.join(root, "untracked"), absolute)) throw new Error(`Unsafe snapshot path: ${file.path}`);
    const content = await fs.readFile(absolute);
    if (sha256(content) !== file.sha256) throw new Error(`WIP untracked checksum mismatch: ${file.path}`);
    if (detectSecrets(content.toString("utf8")).length) throw new Error(`Secret-like content detected in WIP file: ${file.path}`);
  }
  return manifest;
}

export async function restoreWipSnapshot({ snapshot, repo = process.cwd() } = {}) {
  const manifest = await verifyWipSnapshot(snapshot);
  const repoRoot = git(repo, ["rev-parse", "--show-toplevel"]).trim();
  const head = git(repoRoot, ["rev-parse", "HEAD"]).trim();
  if (head !== manifest.repository.baseCommit) throw new Error(`Snapshot requires base commit ${manifest.repository.baseCommit}; target is ${head}.`);
  const status = git(repoRoot, ["status", "--porcelain", "--untracked-files=all"]).trim();
  if (status) throw new Error("Target working tree must be clean before restoring a WIP snapshot.");
  const patchPath = path.join(path.resolve(snapshot), manifest.payload.patch.path);
  if (manifest.payload.patch.bytes > 0) {
    git(repoRoot, ["apply", "--check", "--binary", patchPath]);
  }
  for (const file of manifest.payload.untracked) {
    const target = path.join(repoRoot, file.path);
    if (!ensureInside(repoRoot, target)) throw new Error(`Unsafe restore path: ${file.path}`);
    if (existsSync(target)) throw new Error(`Restore would overwrite an existing file: ${file.path}`);
  }
  if (manifest.payload.patch.bytes > 0) git(repoRoot, ["apply", "--binary", patchPath]);
  for (const file of manifest.payload.untracked) {
    const source = path.join(path.resolve(snapshot), "untracked", file.path);
    const target = path.join(repoRoot, file.path);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(source, target);
    await fs.chmod(target, file.mode);
  }
  return { repoRoot, snapshotId: manifest.snapshotId, restoredFiles: manifest.payload.untracked.map((file) => file.path) };
}


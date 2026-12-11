import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createWipSnapshot, restoreWipSnapshot, verifyWipSnapshot } from "../lib/continuity-wip-snapshot.mjs";

function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-wip-"));
  git(root, ["init", "--initial-branch=main"]);
  git(root, ["config", "user.email", "snapshot@example.test"]);
  git(root, ["config", "user.name", "EVENTSible Snapshot Test"]);
  await fs.mkdir(path.join(root, "src"));
  await fs.writeFile(path.join(root, "src", "app.txt"), "original\n");
  git(root, ["add", "."]);
  git(root, ["commit", "-m", "baseline"]);
  return root;
}

test("captures exact safe tracked and untracked changes while excluding environment secrets", async (t) => {
  const repo = await fixture();
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-wip-output-"));
  await fs.rm(output, { recursive: true, force: true });
  t.after(() => Promise.all([fs.rm(repo, { recursive: true, force: true }), fs.rm(output, { recursive: true, force: true })]));
  await fs.writeFile(path.join(repo, "src", "app.txt"), "original\nchanged\n");
  await fs.writeFile(path.join(repo, "src", "new.txt"), "new safe file\n");
  await fs.writeFile(path.join(repo, ".env.local"), "API_TOKEN=do-not-upload-this-value\n");

  const { manifest } = await createWipSnapshot({ repo, output, deviceId: "home-pc", task: "EVENTSiBooth" });
  assert.deepEqual(manifest.workingTree.capturedTracked, ["src/app.txt"]);
  assert.deepEqual(manifest.workingTree.capturedUntracked, ["src/new.txt"]);
  assert.equal(manifest.workingTree.excluded.find((entry) => entry.path === ".env.local")?.reason, "environment_file");
  const serialized = JSON.stringify(manifest) + await fs.readFile(path.join(output, "changes.patch"), "utf8");
  assert.doesNotMatch(serialized, /do-not-upload-this-value/);
  await verifyWipSnapshot(output);
});

test("excludes secret-bearing source changes from the portable payload", async (t) => {
  const repo = await fixture();
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-secret-output-"));
  await fs.rm(output, { recursive: true, force: true });
  t.after(() => Promise.all([fs.rm(repo, { recursive: true, force: true }), fs.rm(output, { recursive: true, force: true })]));
  const syntheticToken = `gh${"p_"}${"A".repeat(24)}`;
  await fs.writeFile(path.join(repo, "src", "app.txt"), `original\nAPI_TOKEN=${syntheticToken}\n`);

  const { manifest } = await createWipSnapshot({ repo, output });
  assert.equal(manifest.workingTree.excluded[0]?.path, "src/app.txt");
  assert.match(manifest.workingTree.excluded[0]?.reason, /^secret_detected/);
  assert.equal((await fs.readFile(path.join(output, "changes.patch"))).length, 0);
  assert.doesNotMatch(JSON.stringify(manifest), new RegExp(syntheticToken));
});

test("restores a verified snapshot on another clean checkout at the exact base commit", async (t) => {
  const repo = await fixture();
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-restore-output-"));
  await fs.rm(output, { recursive: true, force: true });
  const target = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-restore-target-"));
  await fs.rm(target, { recursive: true, force: true });
  t.after(() => Promise.all([repo, output, target].map((entry) => fs.rm(entry, { recursive: true, force: true }))));
  await fs.writeFile(path.join(repo, "src", "app.txt"), "original\nresumable change\n");
  await fs.writeFile(path.join(repo, "src", "new.txt"), "portable new file\n");
  await createWipSnapshot({ repo, output });
  git(path.dirname(target), ["clone", repo, target]);

  const result = await restoreWipSnapshot({ snapshot: output, repo: target });
  assert.ok(result.snapshotId);
  assert.equal(await fs.readFile(path.join(target, "src", "app.txt"), "utf8"), "original\nresumable change\n");
  assert.equal(await fs.readFile(path.join(target, "src", "new.txt"), "utf8"), "portable new file\n");
  assert.match(git(target, ["status", "--short"]), /src\/app\.txt/);
});

test("refuses to restore over a dirty target checkout", async (t) => {
  const repo = await fixture();
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-dirty-output-"));
  await fs.rm(output, { recursive: true, force: true });
  const target = await fs.mkdtemp(path.join(os.tmpdir(), "eventsible-dirty-target-"));
  await fs.rm(target, { recursive: true, force: true });
  t.after(() => Promise.all([repo, output, target].map((entry) => fs.rm(entry, { recursive: true, force: true }))));
  await fs.writeFile(path.join(repo, "src", "app.txt"), "original\nsnapshot change\n");
  await createWipSnapshot({ repo, output });
  git(path.dirname(target), ["clone", repo, target]);
  await fs.writeFile(path.join(target, "local.txt"), "existing local work\n");

  await assert.rejects(() => restoreWipSnapshot({ snapshot: output, repo: target }), /must be clean/);
});


#!/usr/bin/env node
import path from "node:path";
import { createWipSnapshot, restoreWipSnapshot, verifyWipSnapshot } from "../src/lib/continuity-wip-snapshot.mjs";

function parseArgs(argv) {
  const [command = "create", ...rest] = argv;
  const options = {};
  for (let index = 0; index < rest.length; index += 1) {
    const item = rest[index];
    if (!item.startsWith("--")) throw new Error(`Unexpected argument: ${item}`);
    const key = item.slice(2);
    const value = rest[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`Missing value for --${key}`);
    options[key] = value;
    index += 1;
  }
  return { command, options };
}

function help() {
  return `EVENTSible WIP snapshot

Create:
  node scripts/eventsible-wip-snapshot.mjs create [--repo PATH] [--output PATH] [--device ID] [--task TEXT] [--summary TEXT]

Verify:
  node scripts/eventsible-wip-snapshot.mjs verify --snapshot PATH

Restore into a clean repository at the exact base commit:
  node scripts/eventsible-wip-snapshot.mjs restore --snapshot PATH [--repo PATH]
`;
}

try {
  const { command, options } = parseArgs(process.argv.slice(2));
  if (command === "help" || command === "--help") {
    console.log(help());
  } else if (command === "create") {
    const result = await createWipSnapshot({
      repo: options.repo ? path.resolve(options.repo) : process.cwd(),
      output: options.output ? path.resolve(options.output) : undefined,
      deviceId: options.device,
      task: options.task,
      summary: options.summary,
    });
    console.log(JSON.stringify({ status: "created", output: result.outputRoot, snapshotId: result.manifest.snapshotId, excluded: result.manifest.workingTree.excluded.length }, null, 2));
  } else if (command === "verify") {
    if (!options.snapshot) throw new Error("--snapshot is required.");
    const manifest = await verifyWipSnapshot(path.resolve(options.snapshot));
    console.log(JSON.stringify({ status: "verified", snapshotId: manifest.snapshotId, excluded: manifest.workingTree.excluded.length }, null, 2));
  } else if (command === "restore") {
    if (!options.snapshot) throw new Error("--snapshot is required.");
    const result = await restoreWipSnapshot({ snapshot: path.resolve(options.snapshot), repo: options.repo ? path.resolve(options.repo) : process.cwd() });
    console.log(JSON.stringify({ status: "restored", ...result }, null, 2));
  } else {
    throw new Error(`Unknown command: ${command}\n\n${help()}`);
  }
} catch (error) {
  console.error(String(error?.message ?? error));
  process.exitCode = 1;
}


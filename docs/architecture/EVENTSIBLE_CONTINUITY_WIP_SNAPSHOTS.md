# EVENTSible continuity WIP snapshots

Status: foundation contract implemented on a focused branch. No Production, deployment, schema or Asset Studio change is authorized by this document.

## Core requirement

EVENTSible continuity must preserve exact safe uncommitted source changes so unfinished work can be resumed on another authorized computer. A dirty-status heartbeat alone is insufficient.

Every active development computer must eventually publish three separate signals:

1. A heartbeat identifying repository, branch, commit, dirty state, current task and last-seen time.
2. A portable WIP snapshot containing the exact safe tracked diff and safe untracked text files.
3. A pushed private Git checkpoint at meaningful milestones.

The snapshot contract never merges, deploys, changes Production or decides that a build is verified.

## Snapshot contents

`scripts/eventsible-wip-snapshot.mjs create` produces:

- `manifest.json`, including format version, snapshot ID, timestamp, device ID, repository, branch, base commit, task intent, captured paths, excluded paths, hashes and recovery rules.
- `changes.patch`, containing exact safe tracked changes relative to the base commit.
- `untracked/`, containing safe untracked text files with path, mode, size and SHA-256 evidence.

Restore requires a clean checkout at the exact base commit. It verifies every checksum, checks the patch before applying it, refuses path traversal and refuses to overwrite an existing untracked file.

## Secret and artifact boundary

The portable payload excludes:

- `.env` files and environment variants.
- Private keys, certificates, credential files and secret-named files.
- Content matching recognized private-key, provider-token, JWT and secret-assignment patterns.
- Dependencies, caches and generated build output.
- Symlinks requiring review.
- Large or binary files requiring an external artifact pathway.

The manifest records excluded paths and reasons without recording secret values. Excluded media and binaries belong in approved Drive artifact storage with hashes and Continuity Hub links. Credentials must be restored through the owning environment, never through a WIP snapshot.

## Continuity Hub integration

The future Owner-only Continuity Hub must ingest the manifest and payload as one immutable checkpoint. It must display:

- Whether safe source changes are remotely recoverable.
- Whether excluded local changes remain.
- The base commit and device that produced the checkpoint.
- Whether a newer Git checkpoint exists.
- Whether the snapshot has been restored, superseded or retired.

Asset Studio and Research-to-Build views consume this status; they do not duplicate the payload. GitHub remains canonical for committed source. Drive remains canonical for large artifacts. The Continuity Hub remains canonical for current operational state and checkpoint relationships.

## Commands

```bash
npm run continuity:wip -- create --device home-pc --task "EVENTSiBooth gallery moderation"
npm run continuity:wip -- verify --snapshot .eventsible/checkpoints/<timestamp>
npm run continuity:wip -- restore --snapshot <checkpoint-path> --repo <clean-checkout>
```

## Remaining integration work

- Add authenticated encrypted checkpoint upload and retention.
- Add the Home PC and DJ laptop heartbeat service.
- Add GitHub checkpoint-branch publishing after explicit task checkpoints.
- Add Continuity Hub registry, activity timeline and Resume Work interface.
- Add Asset Studio and Research Workspace status cards.
- Add scheduled reconciliation for stale, local-only and superseded checkpoints.
- Physically verify creation, transfer and restoration between the actual Home PC and DJ laptop.


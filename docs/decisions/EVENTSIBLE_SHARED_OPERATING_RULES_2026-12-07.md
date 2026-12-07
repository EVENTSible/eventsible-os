# Shared EVENTSible build and delivery rules

- Owner direction: December 7, 2026.
- Authority: this repository's docs/README.md; current source and deployment evidence override dated summaries.
- Status: proposed repository rollout until the containing PR is merged. This document grants no merge or Production approval.
- The saved EVENTSible_Operating_Directive_2026-12-07.md is the originating handoff. This is the repository-maintained operational policy.

## Start and finish
Before code work verify folder, package.json, applicable AGENTS.md, remotes, Production branch, local/remote HEAD, baseline ancestry, worktree state and Vercel linkage. Preserve dirty/unrelated work. Use an isolated branch/worktree. Read the canonical hub/current-scope reconciliation and current app docs.
Keep scope, exclusions, owner, dependencies and measurable acceptance criteria explicit.
Before pausing preserve repo/branch/base/HEAD, safe unfinished work, test results, blockers, guide changes, rollback and exact next action. Exclude secrets and private customer material from source checkpoints. A draft WIP snapshot foundation is not verified automatic cross-device sync.
Run appropriate tests, lint, type check, build and npm audit; report missing scripts, pre-existing failures and checks not run. Do not use npm audit fix or broad upgrades. Verify environment presence without values, no-secret checks, exact-source Preview, browser/mobile/console/runtime QA as applicable, and rollback/Production readiness. Make a focused commit and structured report.
Merges, Production, schema/data changes, Host PIN use, active-room changes, DNS/domain and destructive actions retain explicit owner approval gates. Do not treat this policy as approval for them.

## One system per responsibility
OS owns canonical business records and business-media metadata. Website/Builder owns public discovery and planning, then submits into OS. Site Studio is an OS module publishing through the existing public-content contract.
VINCE/ECC owns rooms, identity, guests, requests, Unified Show Queue, games, Host and Audience state. Party Hub owns local media, indexing, playback, offline behavior and venue-appliance operation. Booth Console owns bounded operator/device workflows.
Drive stores source files. Reuse existing Research and Feature Hub, Asset Catalog, Build Hub and Continuity records. No parallel CRM, queue, identity or master catalog.
VINCE Player top-level tabs remain exactly Main, Tools and Info. Host remains PIN-protected; Join, Player and Audience remain public. Quick Start stays non-destructive; Emergency Clear returns Audience safely without deleting event data. Secrets remain server-only.

## Local media authorization
Trav approves internal EVENTSible discovery, indexing, metadata inspection, testing and playback of existing music/audio/video on his computers, local drives, external SSDs and SD cards.
Do not repeat track-level permission requests or music-rights audits. Record owner approval once and continue.
Preserve originals. Index before proposing destructive deduplication, renames or moves. Keep song identity, file/version identity and source availability distinct.
Disconnected drives, unsupported codecs, corrupt files and provider technical restrictions are technical facts, separate from owner approval. Do not infer access to an unavailable computer.
Public redistribution and cloud uploads are outside this authorization. Do not interrupt a live show or alter an active room without the required action-time authorization.

## Research produces practical work
Use EVENTSible_Research_and_Feature_Hub.xlsx as the only master research index. Deduplicate and preserve existing IDs, provenance and contributor evidence.
Prefer a rapid primary-source pass; deepen only for uncertain identity, active blockers, substantial integration or meaningful security/technical uncertainty.
Extract useful mechanics, propose an EVENTSible Original, map it to current foundations and specify the smallest useful slice and acceptance test. Do not default to subscriptions.
Separate completed research, approved scope, implementation, physical QA and deployment. Preserve Include now, Deferred, Rejected and Needs research decisions. Resolve relevant scope before declaring delivery complete.
Treat collaborator results as reported until independently checked.

## An operator guide is part of delivery
For each build or materially changed workflow provide a source-accurate versioned guide:
1. Purpose, intended operator, supported device/OS, version and evidence date.
2. Requirements, setup/install, exact launch entry and first successful session.
3. Numbered normal-operation steps using real labels and expected visible results.
4. Audio/display/camera/sensor connections and audience/guest workflow when applicable.
5. Offline limits, common failures, safe fallback and recovery.
6. Save/export, shutdown, team handoff and short event-day checklist.
7. Screenshots/diagrams where useful, an offline copy where supported, and an existing help entry point.
Operator walkthrough validates usability. Label unperformed device/role checks. Missing guides leave delivery incomplete without erasing proven implementation.
Cover VINCE, Booth Console, Party Hub/Jukebox, motion games, Magic Scanner/EVENTSiBooth, HQ, Website/Builder/Site Studio and Asset Studio as applicable. Locate and reuse existing guides; do not invent controls or create a new help application.
Use [the shared guide template](../operations/OPERATOR_GUIDE_TEMPLATE.md). Start HQ work from [the dated HQ operator guide](../operations/HQ_OPERATOR_GUIDE_2026-12-07.md).

## Overnight coordination and evidence
The 4 a.m. America/Indiana/Indianapolis coordination task consumes actual outcomes of existing Drive Watch, intake and research tasks, plus source/CI/deployment evidence. An enabled schedule is not a completed run.
Report changes, where builds stopped, failures, source timestamps, guide/checkpoint gaps and today's top three actions. Separate unattended review, separately configured bounded coding, hands-on device QA and approval-gated work.
One coordinator does not create working integrations or laptop access. Preserve current trackers and individual task write boundaries.
Use PRODUCTION VERIFIED, LIVE, IMPLEMENTED, PARTIAL, PLANNED, DEFERRED, HISTORICAL, SUPERSEDED, NEEDS VERIFICATION and SOURCE NOT ACCESSIBLE precisely. Distinguish Production, Preview, local and physical evidence. Never claim full chat coverage from excerpts.

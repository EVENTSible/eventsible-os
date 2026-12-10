# Shared EVENTSible build and delivery rules

- Owner direction: December 7, 2026.
- Authority: this repository's docs/README.md; current source and deployment evidence override dated summaries.
- Status: proposed repository rollout until the containing PR is merged. This document grants no merge or Production approval.
- The [saved EVENTSible Operating Directive](https://chatgpt.com/library?file_id=libfile_fde3_f-c9afa6d267d08191a9d3569daf7a01f8_42f4a4692c9081918e7ea033ab68e3fc&account_id=personal) contains the originating owner directions, including the December 10 update. Use this repository-maintained policy for source work.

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


## Owner operating correction, December 8, 2026
This supplements the original directive. Its original date and evidence checkpoint remain historical. The goal is a usable company operating system, with self-service editing and review, not a collection of reports or an assurance that every chat/device is connected.

### One accountable workflow
Keep the current sources of truth: Drive originals plus existing Asset Catalog/Media Review; the single Research and Feature Hub workbook; OS canonical business/media records; existing Build Hub/Continuity records; repository source/PR/CI history and deployment evidence. Use their stable IDs and links. Do not introduce another master tracker or replacement application.

Every handoff must identify its source timestamp, actual outcome, receiving canonical record, next responsible consumer/executor, dependency and observable completion result. Preserve the distinction between captured, triaged, assigned, safely preserved, committed, tested, Preview, approved release, operator verified and closed. A completed task run can still have a blocked result. A report or scheduled job does not establish integration or successful delivery.

### Drive filing and asset organization
The existing Drive Watch may now reconcile the existing Asset Catalog and file up to 20 verified intake items per run into established, unambiguous folders, aiming for at least three where eligible. Preserve filenames, Drive IDs, bytes, modification times, originals, unrelated parents and sharing. Match exact IDs first. For large archives, consume existing complete integrity manifests and require current name/size/SHA-256 agreement; do not repeatedly rescan unchanged packages.

Read current catalog cell structure and source/destination metadata before writing. Update the existing row or add a row only for an absent exact ID. Move using parent changes, then verify the unchanged file identity/content and new parent and reconcile the catalog path. On uncertainty stop the item, read back, report partial state, and do not repeat a mutation blindly. Do not create folders, delete, overwrite or bulk-rename originals. Use descriptive titles, service/event grouping, tags and proposed labels to improve findability.

The photo goal is a sorted, searchable, owner-reviewable library, with date/event/service where evidenced, orientation, quality, source ID, usage state and next action. Do not infer event identity or identify a person from a face. Internal review approval and public publication are separate. The owner chooses editorial photos through the intended tool. A few photos placed in code are a temporary website improvement, not delivery of the media workflow.

Intact filing, successful CRC checks, decoding, application compatibility, event rehearsal and public publication are separate outcomes. Remaining usability checks belong with the filed catalog record and must not leave a technically verified, clearly routable archive permanently in intake.

### Site Studio and quick review
Build on the existing OS Site Studio, media records and public-content contract. The current source supports selected Classic homepage text, a hero image, up to three gallery images, six optional section controls, and limited Power welcome/subtitle fields. It is not a site-wide content manager. Its Drive form queues private candidate links; source currently has no complete owner-facing candidate approval/rendition workflow. Hosted private rendering remains unverified. Existing hardcoded photo derivatives do not prove the owner can replace them in the editor.

The next delivery target is a single end-to-end owner workflow: find a labeled source item, inspect its preview/provenance and intended use, select or hold it, produce/reuse a suitable rendition through an explicitly authorized path, attach it to supported content, save a private draft, preview desktop/mobile, publish the exact saved revision when approved, verify the consumer and restore the prior revision. No SQL, code edit or chat prompt should be required for routine editing after delivery.

Define page-by-page coverage before claiming the website is editable. Homepage Classic/Power, services, packages, portfolio/media, contact/inquiry and other active public routes, Builder-owned content, and HQ front-door content require explicit supported/unsupported fields and acceptance checks. Pricing/calculation, business records, auth, room controls and protected navigation remain with their existing owners, not arbitrary CMS controls. Prioritize useful incremental coverage and keep unsupported areas visible.

Quick asset review should support preview, descriptive label, service/build/event grouping, selection/hold reason, internal readiness versus public publication state, source ID and next action using existing records. Reuse approved internal media across builds without new track-level permission gates. An inaccessible local drive, corrupt codec or incompatible model is a technical blocker, not unknown owner permission.

### Practical morning coordination
Lead with no more than 200 plain-language words: what now works, what still does not, what the system handled and at most three actions genuinely needing Trav. Each owner action needs purpose, estimated effort, exact accessible screen/link, source-verified control, expected visible result and fallback. Do not hand the owner unexplained developer commands, commit reconciliation or generic verification work. If the required control is absent, call it a product delivery gap and prepare the bounded executor work package.

Keep engineering evidence in an appendix and keep all active lanes in the detailed report. Select the owner-facing three by gigs, revenue and shared dependencies. Consume actual existing task results and saved reports; compare run IDs/timestamps before treating a result as latest. Do not repeat resolved issues from old summaries. Delivery being unknown must not be called confirmed delivery. Quiet notification settings must not erase a durable completion/handoff record.

Preserve existing task IDs, schedules and ownership. Drive Watch performs bounded organization; Router/Worker use the existing master research workbook; Morning Coordination checks downstream completion; Production Smoke Test reports application failures separately from network/access failures. No new duplicate jobs. Tasks must not silently become autonomous coding or deployment executors.

### Work continuity and definition of delivery
An old one-shot computer-sync task finished blocked; it is not current synchronization. Connect an actual authorized executor to each relevant computer before claiming local audit, safe dirty-work capture or cross-device restore. Record exact repo, branch, base/HEAD, worktree state, preservation, tests, resume action, dependencies and guide in existing continuity records. Private media stays on its existing approved storage; only safe code/checkpoints belong in Git. Passing a commit between computers does not synchronize attached music drives or device settings.

A workflow is delivered when it works in its declared environment, connects to the existing downstream records, survives restart/recovery, has an accurate operator guide, and a relevant operator can complete the normal task without developer intervention. Software, installed-device and live-event verification remain separate evidence. Keep VINCE, Party Hub/Jukebox, Booth Console, Motion games, Magic Scanner/EVENTSiBooth and HQ gig preparation in scope alongside the website.

Build work still needs an authorized executor and isolated branch. Use local/disposable testing when hosted isolation is unavailable. No purchase or plan change, merge, Production promotion, schema/data mutation, active room/Host PIN, DNS or destructive action is authorized by this correction. Do not bypass an approval gate to make a report look complete.


## Asset Studio and printed-card clarification, December 9, 2026
The owner clarified that the primary review interface is the existing EVENTSible Asset Studio V1, not Site Studio's Drive-link intake. Extend that existing gamified quick/bulk review experience to photos, video, audio, model/build files and relevant research handoffs. Do not build a replacement app or make the owner use spreadsheets as the normal interface.

Reported prior checkpoint: EVENTSible/eventsible-os, branch codex/asset-studio-v1, local commit f68803b6cc2abb41831a0aef8ae1c4f7ceca21dc, worktree C:\Users\itsTr\.codex\worktrees\asset-studio-v1\eventsible-os, reported route http://127.0.0.1:3137/admin/asset-studio. These are retrieved prior report-back details, not newly inspected local source. Connected GitHub branch lookup returns404 and commit lookup422/no commit. Recover/verify the real local branch and its docs/integrations/ASSET_STUDIO_V1_REPORT_2026-12-02.md before implementation. Do not claim the app is absent or needs rebuilding merely because main lacks it. The root checkout was also mentioned historically; use worktree discovery rather than overwriting either location.

Proposed first extension: private thumbnail/contact-sheet batches, batch gig/event/date/service/build tagging, optional owner-supplied people labels (team/performer/guests/unknown), photo/video preview, select/hold reasons, undo, save-and-resume, conflict handling and progress based on real resolved items. Machine inspection handles hashes/formats/technical classification; owner review supplies business context and preferences. Do not require identifying every guest or manually approving every internally authorized audio track.

Use existing Drive IDs, catalog/media records and revision contracts. The normal human interface should be Asset Studio; the existing catalog/workbook remain backing records until a separately verified parity migration. Group files without destructive renaming. Internal readiness, technical suitability and public publication remain independent. Preserve original files and allow mixed/unknown groups to be corrected without losing other decisions.

First useful run should be a small real batch that persists and resumes correctly, not a claim that all current Drive contents were reviewed. Confirm the actual current scoped inventory rather than recycling the historical999-record import or treating all archive entries as unique usable assets. Site Studio consumes suitably reviewed public media afterward; it is not a prerequisite for privately sorting today's photos.

Storage cleanup belongs in the same review flow. Distinguish exact byte duplicates, alternate encodings/sample rates, near-duplicate images and metadata companions. Show retained canonical copy, all reference/pack relationships, hashes/sizes and realistic recoverable bytes before any cleanup. Five FilmCow192kHz archives total4,104,909,202 bytes; corresponding48kHz archive metadata totals1,052,257,123 bytes. They are different files, not proven identical audio sets. Do not delete higher-quality sources merely because smaller versions exist. Verify useful equivalence and any chosen offline master retention before a separately approved destructive action. Existing exact-duplicate findings can be reviewed without treating variants as duplicates.

Carrd at https://eventsible.carrd.co/ is the existing printed-business-card QR destination. Preserve that exact destination and the roughly1,000 already printed cards. Improve it as a mobile customer funnel into the existing public site, quote/inquiry and Builder; keep live-guest entry separate and social links secondary. Do not create a second CRM/form system there or expose private HQ controls. Carrd remains editable through Carrd, while OS Site Studio owns its supported public-content workflow. Do not promise automatic Site Studio control of Carrd without an actual integration.

Live Carrd link review found the current Website button points to eventsible574.com, DJ Service Event Form to firstfamdjs.com, quote through a Google-wrapped GigSalad URL, and footer Email to199XSound@gmail.com despite the heading showingfirstfamdjs@gmail.com. These are observations, not authority to silently replace contact records or publish changes. Prepare concrete copy/layout/link updates; verify intended destinations and contact registry before publication. No reprint, domain change or paid upgrade is required merely to prepare the redesign. Account/editor access and actual plan tier remain unverified.

## December 10 shared Codex workflow and handoff

Apply this workflow to EVENTSible development, research, documentation, release review and device QA. Use the existing project guide and Continuity record for the app. Keep the scope of each delivery proportional to the change. A small fix can have a short handoff. A changed operator workflow needs matching instructions.

### Keep development moving when operator QA is blocked

- **Development and preparation.** Continue authorized work that is independent of the blocker. Examples include source review, isolated fixtures, focused tests, code or documentation already in scope, sanitized evidence, and preparing a checkpoint or candidate package. Keep changes away from any build under active rehearsal. If the next change depends on the blocked result, preserve the checkpoint and stop that dependent work.
- **Operator and device QA.** Use the exact app build, isolated environment or approved room, account role, and hardware or operator required by the test. Preserve action-time approvals. Prepare the start screen, expected result, safe exit and handback before the operator joins.
- **When access is missing.** After a bounded preflight, mark the affected step WAITING FOR OPERATOR, ACCESS BLOCKED, or APPROVAL REQUIRED. Capture the exact missing action, build and resume point, then switch to independent in-scope work. Preserve and close any task-owned session only when authorized and safe. End with a checkpoint when no independent work remains. Keep setup and gate wait separate from measured QA. Start the test clock only after prerequisites are visibly ready, and report the actual sample counts. Zero samples means the test did not run.

VINCE example: the December 10 native candidate reached a locked synthetic Host gate, with zero measured requests and zero measured Host returns. Prepare a separate safe candidate or review while the operator step stays pending. A replacement package needs its own applicable approval. See the [December 10 VINCE rehearsal report](https://chatgpt.com/library?file_id=libfile_fde3_f-30f93f2cd7908191a75656af20fad87c_42f4a4692c9081918e7ea033ab68e3fc&account_id=personal).

### End with the same usable handoff

For each substantive task, update its existing handoff or Continuity record. Include where work stopped, source/branch/base/HEAD or artifact version, where it was tested, what actually passed/failed or remains blocked, the exact next step, and the person or machine that can take it. Preserve dirty work and recovery instructions where relevant. Use explicit software, Preview, Production, installed-device and operator evidence labels as applicable.

Always end the substantive task report with **FILES TO SHARE WITH CHATGPT**. List the actual file or verified link to the main report first, then the matching operator guide and smallest useful sanitized evidence if applicable. Use **Required** and **Optional** labels, exact filenames and paths or links, and a short purpose for each. Include a build ZIP only when the next task needs it and it is cleared for that destination. Tell Trav which machine holds a local file. If the report or guide is already directly connected and available to the receiving chat, link it and state that no re-upload is needed. For a chat-only result, state that there are no files to attach. Keep secrets, PINs, private logs, customer data and unrelated media out of shared handoffs.

### Deliver an operator guide when the experience changes

Update the existing versioned guide for the build. Start with the actual device, version, launch entry and role. Give numbered steps using current screen and button labels. Cover first successful use, normal event workflow, outputs and attachments, what works offline, common problems, safe recovery, shutdown and handoff. Show the expected result at each decision point. Add sanitized screenshots when they make a control easier to find. Record which steps were read from source, checked in the app, or tested by a person on the target device. Use the Magic Scanner style of setup-through-shutdown walkthrough for every new or materially changed operator workflow. For minor changes, update only the affected steps or link the current guide.

### Adopt through existing instruction entry points

Keep this directive as the shared policy handoff. Carry the change into the existing repository policy rollout rather than creating a competing playbook. Use root or app-specific AGENTS.md instructions to make this behavior automatic in source work. Preserve existing framework instructions and app-specific rules. Use Codex home guidance for personal defaults on the environments that support it, and the existing ChatGPT Project instructions for related chats. Each setup requires its own read-only adoption check.

Suggested short instruction for the active EVENTSible repo or Project:

> For substantive EVENTSible work, follow the shared operating directive and the app's current guide. Separate independent development from operator, device and approval-gated QA. When gated, record the exact resume point and continue safe in-scope work. Count only actual measured QA. Deliver a version-matched step-by-step guide for changed operator workflows. Finish with FILES TO SHARE WITH CHATGPT, exact Required/Optional paths or links, and the next action.

Record rollout as verified only after a fresh task can identify the rule it read, show what it would do when an operator step is blocked, point to the current guide, and produce a usable file list. Check this in each actual repo/worktree, connected machine or Project before claiming coverage. Use existing rollout PRs and Continuity records. This update defines the standard and grants no app, environment, release or operator approval.

### Magic Scanner / EVENTSiBooth guide discovery

The existing `EVENTSible/eventsible-pinata-party` source contains the [Magic Scanner Event Runbook](https://github.com/EVENTSible/eventsible-pinata-party/blob/main/EVENT_READY_RUNBOOK.md). It describes the local Piñata pilot, including event setup, scanner/display operation, LAN fallback, restart and a physical go/no-go. The later Celebr8 handoff identifies `READ FIRST - Celebr8.md` in its Windows quick-setup package. Its reported revision is unavailable from the connected remote. Confirm the actual Windows checkout and build-specific guide before adding local instructions or using the newer package at an event.

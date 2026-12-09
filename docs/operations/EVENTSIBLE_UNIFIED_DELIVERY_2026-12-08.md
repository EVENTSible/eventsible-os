# Unified operating delivery, December 8, 2026

Decision owner: Travis H.
Status: policy/work-package correction; operational workflows remain PARTIAL.
Canonical authority: [shared build and delivery rules](../decisions/EVENTSIBLE_SHARED_OPERATING_RULES_2026-12-07.md) and [documentation hub](../README.md).
This is a delivery contract and source-based discrepancy record, not another master tracker. Use existing Asset Catalog/Media Review, Research and Feature Hub, Build Hub/Continuity, OS records, repository history and deployment evidence for work state.

## What failed
The existing Drive Watch prompt explicitly prohibited moves and catalog writes. Research and discovery could finish while the receiving filing/implementation workflow remained absent. Its current prompt has been changed to bounded catalog reconciliation and verified intact filing. This configuration change is not proof of a subsequent successful scheduled execution.

Site Studio source has selected homepage controls, private revision save/publication, and Drive-link candidate queuing. It does not expose a complete candidate approval/rendition UI or site-wide content coverage. Four code-placed reviewed images improve a Preview; they do not give the owner routine editing control.

The old Sync EVENTSible Computers job is a finished September one-shot whose result says neither machine was synchronized. A WIP snapshot draft is not an active cross-device service. Delivery must use connected executors and verified restore checkpoints.

## Current evidence
Read on December 8, 2026:
- OS main: 5a2606ff438714b3b16b0574634c10f9fdb82911; package eventsible-os-admin.
- Public main: e78bd3ada79cf88ee1306513c025431c82271736, observed in current PR10 base.
- [Public PR10](https://github.com/EVENTSible/eventsible/pull/10): open draft, head e1307482836f5a7e5747b5a6322eb985d0172d30. Photo/link/copy changes are not Production.
- [HQ PR58](https://github.com/EVENTSible/eventsible-os/pull/58): open draft, head ecc2e4f4d2eb5e9c00ba1b23b119f0c550fdf46e. Respect its pending security/PR57 dependency.
- Actual latest Morning Coordination, Drive Watch, Router and Worker records were inspected, with matching result/run IDs. Completed execution was recorded; delivery remained unknown. Smoke Test's inspected latest run was December 6 and had network-blocked live probes despite healthy provider evidence.
- Drive Watch's inspected latest result reported CP's 09. Skins folder inaccessible. Direct lookup still failed in this review. This is not proof of deletion. The filed 9. Skins.zip is not established as a replacement.
- The eleven ZIPs were filed during the December 8 owner-authorized interactive pass, not by the old read-only Watch. Name, ID, size, SHA-256, modified time and destination were read back for all eleven. Existing catalog rows were updated without creating a second tracker.
- Current main docs/README.md contains older release-status text and the earlier media-free variant. Treat historical dates as provenance. A pending photo branch does not silently supersede main.

## Site editing coverage, verified from source
Primary sources: [field mapping](../integrations/SITE_STUDIO_FIELD_MAPPING_2026-10-27.md), [editor](../../src/components/site-studio-home-editor.tsx), [page](../../src/app/admin/site-studio/page.tsx), [actions](../../src/app/admin/site-studio/actions.ts), and [migration](../../supabase/migrations/20261028213219_site_studio_v1.sql).

| Surface | Existing source support | Delivery gap |
| --- | --- | --- |
| Classic homepage | Headline/highlight/introduction; section headings/copy; approved hero and up to three gallery images; six optional sections and final CTA | Hosted owner walkthrough, real media pipeline and consumer verification remain required |
| Power homepage | Welcome and six panel subtitles | Whole cover, panel titles/artwork/order/destinations are protected and not general editor controls |
| Media intake | Paste Drive link/ID, title/description, Queue for private review; candidate list | Not a thumbnail browser, approval tool, public rendition worker, batch classifier or full Asset Studio |
| Media eligibility | Existing os_site_media needs approved status, usage_approved, permission_confirmed, public URL and alt text | No complete source-observed owner candidate approval/rendition UI; reuse the record/contract instead of inventing another media store |
| Other public pages | Services, service detail, packages, media, contact, inquiry, Discover, Fast Track, Stage, Workshop and ArtBeat routes exist | Route existence does not establish editor support. Inventory actual content ownership before adding page controls |
| Builder | Owns public planning, package configuration/calculation and OS submission | Do not move business/pricing/calculation authority into arbitrary website text controls; separately define editable copy/examples |
| HQ front door | Source page and pending reviewed-photo branch | No source proof this page is controlled by homepage Site Studio |
| Private HQ and event tools | Existing OS/VINCE/Party Hub ownership | Not a generic public CMS surface; preserve roles, room protection and Player Main/Tools/Info navigation |

## December 9 correction: extend the existing Asset Studio first
This takes priority over treating Site Studio's candidate-link form as the primary review UI. The owner wants the existing fast/gamified asset checker extended to all reviewable media and relevant Drive material. Site Studio is a downstream publishing consumer.

### Recover before implementing
Prior report-backs identify Asset Studio V1 at C:\Users\itsTr\.codex\worktrees\asset-studio-v1\eventsible-os, branch codex/asset-studio-v1, local commit f68803b6cc2abb41831a0aef8ae1c4f7ceca21dc, route http://127.0.0.1:3137/admin/asset-studio and local report docs/integrations/ASSET_STUDIO_V1_REPORT_2026-12-02.md. Historical root-checkout references also exist; inspect git worktree list rather than overwriting a folder.

Reported features: gallery/list, search/filter, Quick Review, bulk decisions, shortcuts, undo, persistence, conflict protection and separate approval dimensions. These are checkpoint claims, not fresh local-source verification. GitHub branch lookup currently returns404 and local-commit lookup422/no commit. No matching source was found in this cloud workspace or the bounded Drive search. Do not build a replacement from main.

On the actual connected Windows executor:
1. Verify the workspace, package, AGENTS, remote, Production branch, local/remote HEAD, baseline ancestry, worktree/dirty state and Vercel linkage. Preserve all dirty and unrelated work; never switch/reset blindly.
2. Read the actual local report and existing implementation. Confirm launch command, port, backend/auth mode, decision persistence, media previews and catalog import scope from source, without printing env values.
3. Inspect source/history for secrets, private previews, customer data and unsafe generated files before preparing any source-only recovery branch/snapshot. Preserve the original local branch/commit. Review automatic Preview triggers before any authorized push; no force push or Production release.
4. Establish current parity with exact Drive/catalog IDs. Historical999-record import and1270-record comparison are stale scopes, not today's total. Research Hub remains its existing master.
5. Extend only the smallest verified current review slice. Existing persisted decisions/undo/conflict handling must survive the change. Do not bypass real Owner auth, repoint to Production or add a new media database to rush a demo.

### Photo/video review mission, proposed UI
- A private contact sheet, initially20 items per session, with selection checkboxes, clear media type and full preview on demand.
- Group suggestions from folder/capture-time clues are labelled suggestions. Bulk assign an existing gig/event, service and optional date; keep Unknown/Mixed and individual overrides.
- Optional owner-supplied people labels: Team, Performer, Guests, Unknown and named person where the owner supplies it. No need to name every guest; do not infer identity from faces.
- Batch actions: label/group, usable/hold with reason, internal readiness, publication state, favorite and next-build relevance. Keep technical readiness and public use separate.
- Video poster/scrub preview, duration/orientation and optional playback; no autoplaying show audio. Reuse the actual private/local preview path and report unsupported/offline files honestly.
- Apply-to-selected, visible save confirmation, Undo, conflict feedback, pause/resume and honest remaining-session progress. Do not reward clicks that do not persist a decision.
- Use existing IDs and writeback contracts. Filenames/Drive source objects stay intact. The catalog is backing data rather than the normal operator screen.
- Machine inspection handles hashes, formats and duplicate candidates. Human review supplies gig context, useful scenes, preferences and exceptional questions. Do not turn the entire archive into one question per entry.

First real-session acceptance: twenty available photos/video items can be grouped across at least two batches; hold/unknown and corrections work; saved decisions survive refresh/restart, Undo and conflicts behave correctly; no duplicate canonical IDs appear; original files/sharing remain unchanged. Log actual results and then proceed to a larger batch. This is not a promise that every current Drive item can be verified in one sitting.

### Cleanup mission
Three separate groups: exact byte duplicates, alternate-quality/format versions, and visually similar shots. Show the retained copy, source IDs, references/pack membership, hashes, sizes and realistic reclaimable bytes before cleanup. Selected for archive/offline is not deleted. Follow existing destructive approval boundaries.

Five FilmCow192kHz archives total4,104,909,202 bytes. Their48kHz counterparts total1,052,257,123 bytes. Archive hashes differ; same useful sounds and format suitability require checking before consolidation. The3,052,652,079-byte size difference is a comparison, not promised recovered space. Preserve quality masters until an approved, verified retention/offload choice is made. Existing catalog exact-duplicate groups include Enemy_Animations_Set,2D Pixel Dungeon and repeated license PDFs; their retained-peer relationships must be read back before action. No deletion occurred in this design/source review.

### Next consumer
Useful internal assets feed the existing VINCE/Party Hub/Booth/Motion/Magic Scanner contracts. Suitable public media proceeds to the existing Site Studio media/revision workflow. Research cards reuse the existing research IDs/workbook, with a separate parity review before UI writeback. Do not mistake privately sorted media for public publication.

### Printed business-card front door
Use [the reviewed Carrd funnel/copy packet](CARRD_BUSINESS_CARD_FUNNEL_2026-12-09.md). Preserve the exact printed QR URL. Carrd stays a small customer-facing entry into the current ecosystem, edited through Carrd rather than pretending Site Studio controls it.

## Downstream work package: reviewed media into Site Studio
Business result: Trav can find a useful photo and change supported website content without a chat prompt, SQL edit or developer replacing source files.

Reuse OS media metadata, Drive originals, existing catalog IDs, Site Studio revisions and the published projection. Current candidate and approved records must remain canonical. Keep internal indexing approval separate from public publication. Do not re-audit each internally approved audio track.

1. Verify the connected executor's folder/package/AGENTS, remote, Production branch, local/remote HEAD, baseline ancestry, Vercel project and dirty worktrees. Preserve unrelated work. Reconcile open PR57/58 and consumer PR10 before choosing a focused isolated branch/base. Read current hub/scope/app docs and installed framework docs before code.
2. Audit existing candidate, rendition and approval paths, roles and grants. Confirm the smallest missing UI/worker slice. Do not assume a schema change is required. If one is required, prepare migration/rollback for separate approval rather than applying it.
3. Add a bounded preview/list of actual accessible candidates with original ID, descriptive title, service/build/event tags only where evidenced, orientation/quality, hold reason and explicit intended use. Preserve filename and source. Do not infer face identity. Keep original-media availability failures distinct from approval.
4. Make the existing media record progress through inspect/select-or-hold, technical rendition readiness and the appropriate usage approval. A selected candidate must not silently become public. Reuse an existing suitable approved rendition. Creation/upload/publication of a new private-source rendition requires the applicable explicit authorization; do not copy a private Drive link into a public page.
5. Connect approved choices to the existing supported hero/gallery controls. Preserve private draft, exact saved-revision publication confirmation, history and restoration. Verify the actual public consumer and protected private Preview using the existing exact-origin contract. Do not weaken auth/CSP or copy Production service keys into Preview.
6. Rehearse against an isolated disposable backend. Earlier December 8 hosted checks found both Free Supabase slots occupied and no isolated branch; do not assume a free hosted environment exists. Local/disposable CI is the no-purchase route while a connected executor/appropriate backend is arranged.
7. Run meaningful focused/full tests, lint, type check, build, npm audit without audit fix, no-secret checks, environment presence without values, exact-source browser/mobile/console/runtime QA and the actual owner walkthrough. Report pre-existing warnings and checks not performed.
8. Make a focused commit; record branch/base/HEAD, worktree preservation, CI, exact Preview, guide, rollback, dependencies and exact resume action in existing continuity records. Merge/Production/schema/data/purchases/DNS/Host PIN/destructive changes retain explicit gates.

Acceptance:
- A known candidate can be found by label/filter and inspected without copying a Drive URL repeatedly.
- Hold persists with a reason; eligible media can be reused without duplicate OS or catalog identities.
- Changing an eligible image and supported text in a private draft survives refresh; unsaved edits do not publish.
- Desktop/mobile Preview uses the real consumer safely. Published projection exposes only approved public fields/media.
- Exact saved revision is published only when separately authorized; previous revision can be restored. Auth/role checks reject unauthorized access.
- The operator follows the guide without developer commands. Record actual environment/date and any remaining physical or publication checks. Passing CI alone does not close the package.

## Coverage and next bounded slices
Keep all these lanes in existing Build Hub/Continuity records; this table assigns acceptance targets, not new verified statuses.

| Lane | Required usable outcome / next proof |
| --- | --- |
| Public website / Builder | Searchable approved content and declared page editing coverage; inquiry reaches existing HQ records exactly once in authorized test |
| Site Studio / Asset Studio | First complete work package above; then services/portfolio/page coverage in bounded slices |
| HQ / Trav, Missy, CP | Existing role-scoped inquiry-to-gig preparation, calendar, staff, equipment, tasks and handoff; no second CRM |
| VINCE/ECC | Existing identity/rooms/Unified Show Queue/Host/Audience flow; verified ordinary guest/operator use and safe recovery |
| Party Hub/Jukebox | Local indexed media, persistent queue, audio/display/start/recovery on the actual appliance; disconnected laptop is not inspected |
| Booth Console | Existing adapters and operator/device workflow rehearsed with its actual controller/audio/display |
| Motion Lab/games | Current build source/guide plus actual supported sensor/input, screen and safe exit checks; avoid reviving superseded game plans |
| Magic Scanner/EVENTSiBooth | Reuse existing installed build and guide; current camera/printer/tablet/offline/recovery walkthrough |
| Assets/photos | Organize, label, classify and make owner review efficient; preserve originals, variants and source IDs |
| Research/DevSync | Existing master workbook reference -> useful mechanic -> approved scope -> executor handoff -> downstream evidence |
| Continuity | Safe checkpoint can be restored and resumed on a connected second device; explicit local-media/device limits |

## Operating loop
Drive discovery/filing -> existing Catalog/Media Review or Router -> existing research/build records -> bounded authorized execution -> commit/test/Preview -> separate release approval -> operator check -> verified close.

Morning Coordination consumes actual results and checks each transition. A handoff includes next consumer and acceptance proof. Do not mark a package closed because a report says "done" while the next system cannot consume it. If a blocker repeats, name the missing access/decision/component and prepare the smallest practical alternative, rather than adding a new research spiral.

The owner's first view is no more than 200 plain-language words and up to three genuine owner actions with purpose, time, accessible link, source-verified control, expected result and fallback. Engineering refs belong in the appendix. Missing UI is a product gap, not homework for Trav. No complete-chat-coverage or continuously connected-device claim is made.

## Change boundary
This is documentation only. Existing six job prompts were updated in place; schedules and job identities retained, none rerun. Those changes are saved configuration, with first subsequent execution unverified. No runtime code, schema/business data, public content, purchase, active room, Host PIN, merge or Production promotion is part of this documentation change. Any automatic branch Preview attempt is not an accepted operational release.


## Existing rollout reconciliation
This work is folded into existing OS PR56, preserving its HQ guide and guide template. Duplicate PR59 is superseded/closed; its unmerged commit is retained as provenance only. Public/Builder PR7 and VINCE PR37 were reported in the saved December 8 morning report as corresponding policy-rollout drafts; their latest contents were not reverified in this focused pass. Do not mark whole-ecosystem rollout complete until their actual source and applicable agent entry points are checked.

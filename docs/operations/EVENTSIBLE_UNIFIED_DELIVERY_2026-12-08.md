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

## First complete work package: owner asset review into Site Studio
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

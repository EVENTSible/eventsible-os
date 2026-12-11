# HQ real-photo front door: operator and maintainer guide
Date: December 8, 2026. Status: IMPLEMENTED ON REVIEW BRANCH; exact-source CI and hosted visual acceptance must be recorded in the PR. Not Production verified.
Repository/package: EVENTSible/eventsible-os / eventsible-os-admin. Production main remains unchanged. Baseline f53bb16c5cd767f58665d54f9cfaf9a20c946642, stacked on open PR 57 and its security baseline. This does not resolve the private Site Studio hosted frame boundary.

## Purpose and device requirements
The public HQ front door shows actual EVENTSible outdoor activity setup, crew, Custom Creations and branded canopy images. These are the same four reviewed public derivatives already used by the website. Original Drive files are preserved. The existing HQ logo is retained exactly. Staff business records, customer images and Drive links are not used as public sources. No new application or media index is created.
Use a current desktop or mobile browser and Internet access. No operator installation, Google account or local Drive is required to view the bundled pictures. No offline caching or offline HQ operation is promised.

## Launch and first check
1. Open the exact HQ Preview linked in the PR. Confirm its hostname is the Preview, not eventsible.biz.
2. The opening hero must show the real outdoor tents and activity stations.
3. Scroll to Real people. Real EVENTSible. Confirm the crew, Custom Creations display and blue-canopy setup photos load.
4. Confirm the header/footer logo still decodes and Staff access remains the existing /admin path. Opening the public page must not reveal business records.
5. Repeat at 390-pixel mobile width. Photos should stack, captions remain readable, and the page should not scroll horizontally.
6. Continue using the existing public planning and staff links as needed. Do not sign in, send a magic link, submit a quote or mutate records as part of visual acceptance.

## Normal workflow, outputs and shutdown
Visitors browse examples and follow existing planning or public service links. Staff access still uses existing HQ authentication. Browsing creates no business records or media uploads. Close the tab normally; no save/export or local cleanup is needed. Handoff to Missy/CP includes the exact Preview, source SHA, viewport, screenshot and remaining failure list.

## Troubleshooting and safe recovery
A generic illustration is not a successful real-photo result. Check the exact deployed source and media-free-release.json. The approvedPublicAssets list must contain precisely the existing logo and four photos. Each file must match its pinned SHA-256. Do not widen the allowlist or replace an approved file without deliberate review. A missing image or checksum error should block the build.
Auth/backend errors are separate from static front-door photo acceptance. Do not add a service-role key to a public page or copy Production credentials into Preview. The real-photo public front door does not require a database query.
If a released image fails, retain the previous deployment and revert the focused photo changes, then rebuild the approved predecessor. Application rollback does not restore a database or content history. Production promotion requires separate owner approval.

## Maintainer preparation and coverage
Verify repository/package/AGENTS/remote, source HEAD, base, worktree state, Vercel project/team and deployment target before work. Preserve dirty work. Run contract tests, lint:ci/full lint, TypeScript, build, audit without fix, and exact prepared-source checks. The provider guard retains only checksum-pinned images and rejects other binary media. Prepare a fresh directory through release:prepare. CI uploads fresh prepared source with no environment inputs, node_modules or build output.
GitHub source was used in this review; no claim is made that owner's Windows checkouts, local branches or dirty worktrees were inspected. Local focused release-guard verification passed; final CI, hosted screenshots, image decoding and console results belong in the PR. Authenticated staff workflows and physically disconnected computers were not inspected.

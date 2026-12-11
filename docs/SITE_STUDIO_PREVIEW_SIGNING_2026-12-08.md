# Site Studio dedicated Preview signing

Status: IMPLEMENTED; hosted browser verification pending. Preview only, unmerged.

The paired HQ Preview has an authenticated Owner session and a working platform
transport, but its branch has no SUPABASE_SERVICE_ROLE_KEY. Issuance therefore
fails closed before posting to the website iframe. Do not copy a Production
database administrator credential just to authorize a private renderer.

Hosted Preview now exclusively selects the server-only
EVENTSIBLE_SITE_STUDIO_PREVIEW_SIGNING_SECRET for the existing 90-second signed
rendering capability. A missing Preview secret still fails closed, even if a
database service key is present. Production and disposable local CI retain their
existing signing-key selection. Both issuance and verification use the same
selector. Owner authentication, exact origins, audience, nonce, expiry, body
limits and publication permissions are unchanged.

Configure one randomly generated signing secret only on the dedicated HQ Preview
branch. It is independent of database access and of the temporary Vercel
automation credential. The latter only carries the server verification request
through deployment protection and must be revoked after QA. Never expose either
secret in browser variables, draft payloads, logs, URLs or committed files.

The stable authenticated HQ alias also needs its exact server-only origin in
EVENTSIBLE_SITE_STUDIO_OWNER_PREVIEW_URL. Preview issuance may use that exact
reviewed Vercel origin alongside the immutable deployment origin. Arbitrary
aliases, foreign origins, paths, credentials and query strings remain rejected;
Production ignores this Preview alias setting. This avoids moving the operator
to a new login hostname for each prepared deployment.

Acceptance: tests cover Preview key isolation, missing-key denial, Production
selection, local compatibility and existing capability tamper/audience/expiry
checks. Run tests, lint, types, build and audit; then check actual hosted frame
connection, unsaved Classic/Power updates, responsive views and expiry denial.
Do not save or publish against the connected real backend. Save/publish/restore
acceptance belongs to the already-established disposable two-app workflow.

Rollback: revert the focused selector and two route call changes and remove the
dedicated branch setting. No schema/data change is involved. Reverting code
restores the previous Preview requirement for a service-role signing key, so do
not claim the old hosted frame will work afterward. No merge, Production
promotion, Production configuration, database writes or DNS changes are included.

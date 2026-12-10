# EVENTSible HQ operator guide
Date: December 7, 2026.
Status: PARTIAL. Owner navigation and Site Studio rendering observed; workflow writes and separate Manager/Staff sessions not tested.
Audience: Trav, Missy and CP using their own approved HQ accounts.

## Start here
1. Open https://eventsible.biz/admin in your browser.
2. If sign-in appears, use your approved account. The current source uses Business email and Password; password recovery is available. There is no public signup.
3. Check the navigation to identify your version. Live HQ currently shows Today, Quick Add, Calendar, Gigs and Leads. Gigs links to the booked-work section of Today.
4. If you see Home, Gigs, Calendar, Team and Tools, you are looking at a different revision. That navigation belongs to draft PR #51 in the source reviewed here. Confirm its deployment before using instructions for it.
5. Use your own account. A working Owner session does not prove Missy's or CP's access.

## Find and prepare a gig
1. Choose Calendar.
2. Use Today, Previous month or Next month to reach the date. Master shows the shared calendar; Mine shows your schedule. Upcoming switches the presentation. Filter can hide entries.
3. Select a date with entries and open the event link to its Gig Workspace.
4. Confirm the event date, venue and service time before treating the record as the right gig.
5. Review What needs attention, Event-day essentials, Pinned instructions and reminders, Arrival through load-out, Staff arrival and venue access, tasks and available service/equipment/planning sections.
6. Record missing arrival, load-in, setup, breakdown and must-be-out times for follow-up. Event start is not staff arrival.
7. Follow your role's available controls when updating operational details. Reopen after an authorized save to verify persistence. This walkthrough did not perform saves.
8. Before leaving for an event, confirm the latest crew/call times and prepare an approved fallback copy of necessary details. Offline HQ operation was not verified.

If Today shows old gigs first, use Calendar to find the correct date. The current main source sorts events ascending and displays only the first ten booked rows in that section. A short list is not proof the rest of the gigs are missing. PR #51 provides an upcoming/past split but is not current Production.

## Review inquiries and quotes
1. Open Today and choose Review leads or Leads.
2. Read the inquiry, source, contact preference, event details and next required action.
3. If No draft quote found appears, there is no quote available in that card for approval/conversion. Do not assume the inquiry is already booked.
4. Quote approval and Convert to Gig are Owner capabilities in current source. Manager/Staff/Host accounts do not receive those capabilities.
5. Approve quote and Convert to Gig change business state. Use them only for the correct reviewed inquiry with owner authorization. They were not exercised in this review.
6. Keep an inquiry separate from a confirmed booking. Submitted Wedding Hero planning does not independently prove booking status.

## Calendar and team preparation
1. Use Master for the event overview and Mine for your schedule.
2. Review date entries, assignment information and call times visible to your account.
3. Calendar Add creates an entry workflow; it does not itself prove a client booking.
4. If team availability is unavailable, treat completeness as unknown and confirm before making commitments.
5. No booked event is not a promise that staff, equipment, travel or services are available.
Current code gives all approved operational roles schedule read/self-management. Team/assignment management remains Owner-only in the capability map. Account assignments and database row visibility still require separate role-session verification.

## Site Studio, Owner only
1. Choose Site Studio from HQ.
2. Confirm Site Studio Home and the editor/publication status.
3. Choose Classic View or Power Mode. Classic section selects the area to edit; Power has separate welcome/subtitle fields.
4. Preview checks layout privately. Desktop, Tablet and Mobile in the preview toolbar change the preview viewport.
5. An authorized editing session can change a field and use Save private draft. Expect Private draft saved. Public site unchanged. Do not confuse a private save with publishing.
6. History identifies saved revisions. Publishing is a separate Owner action and requires explicit approval in agent-operated sessions.
7. View live website opens the public site. After an approved publish, compare the intended revision in the public renderer.
At review the status was Not yet saved / New homepage / Public website: static fallback, with Save private draft and Publish disabled and the preview frame present. No draft was changed, saved or published. The complete save/publish/public-reader path remains NEEDS VERIFICATION.

## Role summary from current source
| Role | Operational access | Owner-only examples |
| --- | --- | --- |
| Owner | All listed HQ capabilities | Quote approval/conversion, client activation, team assignments, Site Studio/system management |
| Manager, Staff, Host | HQ reading, import review, operational details, event notes, tasks, schedule reading and own availability | No quote approval/conversion, system management or team-assignment management |

Source capability checks do not replace database/row-policy checks. Do not grant additional access to make a test pass.

## Troubleshooting
| Symptom | Next step |
| --- | --- |
| Access denied | Confirm the approved account/role with Trav; do not share an Owner session. |
| Missing gig on Today | Check Calendar and filters; the current Today section is limited to ten ascending booked rows. |
| No booked event | Check date, filters and schedule completeness before promising availability. |
| Site Studio unavailable | Stop editing and check backend/schema readiness with the maintainer. Do not reset content. |
| Not yet saved / disabled Publish | Confirm whether a valid draft exists. Saving and publishing are separate operations requiring their normal authorization. |
| No current details offline | Reconnect and refresh before relying on the schedule. No verified offline cache is claimed. |
| New navigation differs from this guide | Record deployment/version and use its matching guide rather than guessing. |

## Finish and hand off
Confirm any intentionally changed record by reopening it. Note remaining questions and the next responsible person in the existing HQ workflow. On a shared device use Sign out. Do not send customer details, passwords, links with session tokens or screenshots containing private records to public trackers.

## Verification and scope
Source baseline: OS main 5a2606ff438714b3b16b0574634c10f9fdb82911.
Current Vercel Production record: dpl_5sNw31v4ime7JzDTPwrND8k6aPAu, READY, same source SHA.
Direct browser evidence: existing Owner session opened Mission Control; Calendar rendered; Site Studio rendered its editor and private preview controls with no captured application errors.
Not verified: fresh Owner login, Manager/Staff/Host sessions, individual member visibility, Gig Workspace runtime, save persistence, quote/conversion, form submission, publishing, full mobile layouts, installability or offline use.
Browser automation was later blocked by an extension UI; no further actions were attempted. Source-based steps above are explicitly distinguished from runtime verification.

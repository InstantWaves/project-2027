# Project status — Hamburg Group Hangouts Comedy Night

**Last updated:** 9 December 2026
**Overall status:** Local frontend build passes; backend foundations and launch checklist are documented. This remains a prototype; live intake, email, ticketing, and production deployment are not ready.
**Plan progress:** All 10 steps have been addressed; 1 launch milestone remains open. Event, legal, data-handling, and hosting approvals are pending; backend code is unverified in a PHP/MySQL runtime.

## Completed

- Reviewed the supplied landing-page briefing, technical brief, and Peak Season presentation.
- Recorded the user's decision that this website is for the **Hamburg** event; the Köln show in the presentation is treated as separate.
- Created [step-1-project-definition.md](step-1-project-definition.md), which consolidates the Hamburg brief and identifies conflicting or provisional details.
- Created [step-2-hosting-brand-legal-readiness.md](step-2-hosting-brand-legal-readiness.md), which lists the hosting, domain, brand, legal, and approval checks needed.
- Created [step-3-mvp-and-data-model.md](step-3-mvp-and-data-model.md), a proposed custom-application MVP, conceptual relational model, key constraints, and decisions awaiting approval.
- Created [step-4-mobile-experience-design.md](step-4-mobile-experience-design.md), a mobile-first page structure, form/confirmation journey, FAQ and email-template outline, temporary design tokens, and approval checklist.
- Added a project README and pushed the planning documents to `https://github.com/InstantWaves/project-2027`, branch `main`.
- Began step 5 in a writable checkout: created the Vite React/TypeScript scaffold, installed npm dependencies, and added a minimal PHP API shell and configuration/deployment placeholders.
- Implemented step 6’s German landing-page and multi-step application preview with responsive styling, client-side checks, and a no-storage/no-send completion state.
- Updated the Group Hangouts feature section with Tinder's official product screenshots, a source credit, the documented app flow, and a clear separation between the in-app feature and this event's website application.
- Added step 7's initial MySQL schema, single-use email confirmation endpoint, status-filtered organizer API, status-change audit records, and a documented bearer-token access gate. The secret is not provided and public intake remains closed.
- Added step 8's ordered email-outbox/ticket migration, disabled-by-default ticket issuance for accepted and fully confirmed groups, encrypted ticket delivery payloads, and atomic one-time check-in endpoint. No actual mail sender or QR user interface is connected.
- Added step 9's authenticated aggregate-only reporting route, a dry-run-first retention cleanup CLI requiring explicit policy approval to execute, and a data-handling checklist. No retention period or cleanup schedule has been assumed.
- Step 10: ran the frontend TypeScript/Vite production build successfully, refreshed local run/check instructions, and documented the remaining staging and launch gates. No deployment was performed.

## Still missing or awaiting confirmation

### Event and product decisions

- Final event date/time and venue/address. The Hamburg brief says 29 January 2027 at 20:00, with Birdland preferred and Haus73 as an alternative; date and venue are not final.
- Final capacity and allocation after venue selection.
- Confirmed visitor journey: custom application and selection platform, Tinder Events ticketing, stage applications, or a defined combination.
- Confirmed launch, application, selection, acceptance, and waitlist dates.
- Decision on whether media uploads are needed at launch.

### Hosting and operations

- Selected SiteGround/one.com account and plan, with evidence of EU data region.
- Verified PHP and MySQL versions/extensions, cron support, TLS, backups/recovery, and private upload storage capabilities.
- Approved SMTP details, sending limits, and bounce/error handling.
- Final domain, DNS owner, and staging/production hostnames.
- Admin/staff roles, operational contact, backup owner, and data-request/deletion owner.
- The original workspace root has an empty/read-only `.git` directory. A writable Git checkout now exists in the `project-2027/` subfolder; continue implementation there.

### Brand, legal, and approvals

- Official Tinder brand guidelines, approved logos/colors/fonts, approved imagery, app link, and referenced mockup.
- Named approvers for event details, design, copy, email templates, legal text, tracking, and launch.
- Legal decision on controller/processor roles and any required processing agreement.
- Final approved privacy notice, participation terms, consent wording, filming/image-release process, tracking/cookie behavior, retention schedule, and deletion/withdrawal process.
- The brief's suggested deletion period of 30 days after campaign end is **not approved** and must not be treated as policy.

## Ten-step plan

| # | Step | Status |
|---|---|---|
| 1 | Resolve event and campaign details | **In progress:** Hamburg confirmed; date, venue, capacity, and visitor journey remain open. |
| 2 | Confirm hosting, legal, and brand inputs | **In progress:** readiness checklist prepared; external verification and approvals pending. |
| 3 | Define MVP and data model | **In progress:** proposal drafted; visitor flow, event settings, consent wording, and optional features need confirmation. |
| 4 | Design and approve the mobile experience | **In progress:** experience/content specification drafted; brand assets, final facts, copy, and legal approvals pending. |
| 5 | Set up the application and repository | **In progress:** writable checkout and frontend/API scaffolds created; PHP/Composer/MySQL unavailable locally, host compatibility pending. |
| 6 | Build the public site and application flow | **In progress:** landing page and preview-only form built; backend submission, cross-group duplicate checks, and individual confirmation are pending. |
| 7 | Build confirmations and selection administration | **In progress:** schema and API foundation added; needs runtime verification, individual admin authentication/UI, token issuance, capacity rules, and CSV export. |
| 8 | Add approved email, ticketing, and check-in | **In progress:** queue/ticket/check-in backend foundations added; needs approved templates and SMTP sender, QR presentation/scanner UI, and runtime verification. |
| 9 | Prepare privacy-conscious reporting and data handling | **In progress:** aggregate reporting and guarded retention cleanup added; requires legal/data-owner policy, rights-request workflow, and runtime verification. |
| 10 | Verify and deploy | **In progress:** frontend build verified locally; backend/staging checks and deployment await runtime, host, event, brand, and legal approvals. |

## Current scope boundary

The public page and form are frontend-only previews. No real application submission, database storage, confirmation mail, live hosting configuration, DNS, tracking, or applicant-data processing is active. The form must remain in preview mode until backend and legal approvals are complete. Backend code and migrations have not been run: PHP, Composer, and MySQL are unavailable in the current environment. Do not deploy or treat the bearer-token gate as a finished organizer login.

## Step tracking

**Steps addressed: 10 of 10. Remaining launch milestone: 1.** Step 10 is still open until the release gates in [step-10-verification-and-launch.md](step-10-verification-and-launch.md) are met.

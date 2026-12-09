# Step 3 — MVP scope and data model proposal

**Status:** Draft for product and stakeholder confirmation  
**Working assumption:** The Hamburg landing-page brief is the product source, and applications are submitted to a custom platform. The user has confirmed Hamburg as the event location, but has not yet confirmed the visitor/ticket flow or final event facts. Do not treat this proposal as implementation authorization or as a final product decision.

## Product goal

Let a group of exactly three adults apply for a free, selection-based place at the Hamburg comedy event. Each person must verify their own email and submit their own required acknowledgements/consents. Organizers can review complete groups, select or waitlist groups within the approved capacity, send the appropriate approved emails, and issue/check individual tickets.

## MVP for the custom-application flow

### Public experience

- German, mobile-first event page with event details and approved campaign/legal links.
- Group application form with the exact fields listed in the supplied technical brief.
- Three participant records per application, including distinct email addresses; primary applicant phone number only.
- Server-side validation for required fields, age 18+, maximum story length, and duplicate email prevention.
- Explicit individual consent/acknowledgement records. A group is not eligible until all three participants complete the required steps.
- Unique, expiring, single-use email confirmation links for participants two and three; require an explicit confirmation action after opening the link.
- Application receipt to all three participants only once all required confirmations are complete.
- Clear error, retry, expired-link, and already-used-link states.

### Organizer operations

- Authenticated admin access with role-appropriate permissions and secure sessions.
- List/search/filter applications, including a filter for fully confirmed groups; view group answers and each participant's confirmation/consent state.
- Set application status to new, shortlisted, accepted, waiting list, or rejected; attendance confirmation and actual check-in remain separate states.
- Enforce capacity and record the actor/time for consequential changes. Require confirmation for bulk status changes or bulk email actions.
- CSV export for selection and event operations, protected as personal data and not exposed publicly.
- Minimal dashboard counts and remaining capacity; advanced dashboard/reporting can follow if time permits.

### Communications and entry

- Queue and log transactional messages; support retries and prevent duplicate sends.
- Test-email mode by default during development. Real campaign mail is disabled until templates, SMTP, recipients, and send schedule are approved.
- Approved German templates for participant verification, complete-application receipt, acceptance, waitlist, rejection, waitlist promotion, attendance confirmation/reminder, event reminder, and post-event thank-you, as applicable to the final flow.
- One individual ticket per accepted participant, with an opaque random QR identifier and event/admission details. No personal data in QR payload.
- Authenticated mobile staff scanner with backend validation, atomic one-time check-in, clear used/invalid/cancelled responses, and manual lookup fallback.

### Security and privacy baseline

- HTTPS in production; prepared SQL statements; backend validation; output escaping; CSRF protections; rate limits; secure password hashing and session cookies; appropriate headers; safe error responses; least-privilege DB credentials; audit log; backup/recovery plan.
- Store only the fields in the brief; keep private media outside the public directory if uploads are enabled; never put personal data in analytics or routine logs.
- Capture only approved privacy-preserving campaign/referral information. Do not enable non-essential analytics before the applicable consent decision.
- Configure retention and deletion only after legal approval; do not assume the proposed 30-day period is final.

## Features requiring a scope decision or suitable hosting

| Feature | Brief status | MVP proposal |
|---|---|---|
| Group photo/video upload, video up to 30 seconds | Optional in the brief | Defer unless organizers confirm it is needed and the host supports private storage, size/duration validation, and safe processing. If supported securely, include; otherwise exclude from launch and flag it. |
| Automated Monday report | PDF asks for weekly statistics/report | Provide counts and CSV export first; automate a scheduled report only if cron, recipients, and privacy approval are confirmed. |
| MFA for admins | “Where feasible” in the technical brief | Enable if host/auth design supports it; otherwise document compensating controls and approval. |
| Bot protection beyond rate limits | Security requirement, exact method unspecified | Choose after host capability and acceptable-friction review; do not add a paid external service without approval. |
| Tinder Events audience ticketing | Described in the Köln campaign presentation, not Hamburg brief | Out of scope under the current Hamburg assumption; revisit only if stakeholders select that flow. |
| Separate stage-application workflow | In the Köln campaign presentation | Out of scope unless confirmed for the Hamburg event. |

## Conceptual data model

```mermaid
erDiagram
    EVENT_SETTINGS ||--o{ GROUP_APPLICATIONS : configures
    GROUP_APPLICATIONS ||--|{ PARTICIPANTS : contains
    PARTICIPANTS ||--o{ PARTICIPANT_CONSENTS : records
    PARTICIPANTS ||--o{ CONFIRMATION_TOKENS : verifies
    GROUP_APPLICATIONS ||--o{ MEDIA_UPLOADS : may_have
    PARTICIPANTS ||--o{ TICKETS : receives
    ADMIN_USERS ||--o{ AUDIT_LOGS : performs
    GROUP_APPLICATIONS ||--o{ EMAIL_QUEUE : triggers
    PARTICIPANTS ||--o{ EMAIL_QUEUE : receives
    GROUP_APPLICATIONS ||--o{ TRACKING_EVENTS : aggregates
```

### Tables and key fields

| Table | Purpose and key fields | Important constraints/notes |
|---|---|---|
| `event_settings` | Event name, date/time, venue/address, timezone, application deadline, response dates, capacities, consent/template versions, feature flags | Editable through admin/configuration; defaults are provisional. Store event times with explicit `Europe/Berlin` handling. |
| `group_applications` | Group name, Tinder use yes/no, Group Hangouts tried yes/no, story (max 500 chars), referral answer, application status, submitted/created timestamps, attendance-confirmation status/deadline | Status selection is separate from application completeness and check-in. Capacity changes must be transactional. |
| `participants` | Group ID, role/position, first/last name, normalized email, age, optional social handle, primary phone only, email-confirmed timestamp | Exactly three participants per group, enforced in API transaction and consistency checks. Unique normalized email across the event; three emails must differ. Never collect date of birth unless separately approved. |
| `participant_consents` | Participant ID, consent/acknowledgement key, displayed wording version, accepted state, timestamp | Each participant records their own action; wording/version immutable once used. Required keys are configurable only by authorized legal/admin process. |
| `confirmation_tokens` | Participant ID, token hash, expiry, used timestamp, created timestamp, resend/rate-limit metadata | Store only token hash; cryptographically random, expiring, single-use. Rate-limit creation and attempts. |
| `media_uploads` | Group ID, generated storage name, MIME/type, size, duration, scan result, upload timestamp, deletion timestamp | Optional. Metadata in DB; media stored privately outside web root. No public URLs. Disable if host cannot safely support it. |
| `tickets` | Participant ID, opaque ticket ID/hash, status, issued/cancelled/check-in timestamps, scanner/admin actor | One active ticket per accepted participant. QR contains opaque identifier only. Check-in update must be atomic. |
| `admin_users` | Login identifier, password hash, role, active state, last login, MFA metadata if enabled | No plaintext passwords. Restrict roles and administrative access. |
| `email_queue` | Participant/group, message type, template version, scheduled/queued/sent/failed state, attempt count, dedupe key | Prevent duplicate campaign sends; no raw secrets in queue. |
| `email_logs` | Queue item, provider response category, timestamps, retry outcome | Avoid storing full personal message bodies or SMTP secrets. Retention subject to approved policy. |
| `audit_logs` | Admin actor, action, affected record IDs, timestamp, minimal before/after status metadata | Avoid unnecessary personal data; protect from routine edits. |
| `tracking_events` | Event type, timestamp, campaign/UTM values, privacy-approved pseudonymous/session reference if needed | Aggregate conversion stages; do not include participant names/emails or story text. Retention and consent behavior need approval. |

## Key invariants

1. A submitted group has exactly three participants; no application is selectable until all required participant confirmations and acknowledgements are complete.
2. All participant emails are distinct within a group and cannot be reused by another application for this event.
3. No participant can be under 18; use the brief's age field, not date of birth.
4. A primary applicant can submit only their own acknowledgement/consent. Other participants act through their own confirmation flow.
5. Selection status, participant email confirmation, attendance confirmation, ticket state, and physical check-in are separate concepts.
6. Capacity is configured from the final venue and allocation. Accepted-group changes are transactionally checked to prevent overbooking.
7. Consent wording version and participant action timestamp are preserved; changing wording creates a new version.
8. A ticket identifier contains no personal data; a used ticket cannot be checked in twice.
9. Uploads and exports remain private and are subject to an approved retention/deletion process.

## Decisions needed to finalize this step

- Confirm that the Hamburg site should use the custom-application and selection flow, rather than routing audience tickets through Tinder Events.
- Confirm whether the platform includes a stage-application path.
- Confirm final event date, venue, capacity, allocation, and deadlines before configuring event settings.
- Confirm whether uploads belong in launch scope and which media limits apply.
- Confirm exact consent keys and final legal wording before enabling collection.
- Confirm whether attendance confirmation is required for every accepted group and what a no-response does to its tickets.
- Confirm whether email sending and weekly reporting should be cron-driven or managed manually through the admin interface.

## Step tracking

Step 3 has a proposed MVP and relational model. It is not signed off until the flow and listed decisions are confirmed. **Planning artifacts created: 3 of 10 steps. Remaining: 7 steps.**

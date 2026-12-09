# Backend API foundation

The API uses PHP 8.1+ with PDO MySQL. Copy `.env.example` to a private environment file and configure secrets only in the host's secret store. Never commit real values.

## Routes added in step 7

- `GET /api/health` — process health only; it does not check database readiness.
- `POST /api/confirm-email` — JSON `{ "token": "...", "confirm": true }`; consumes a matching unexpired, unused SHA-256 token hash and confirms that participant.
- `GET /api/admin/applications?status=new` — organizer list, optionally filtered by status; returns up to 500 records.
- `GET /api/admin/reporting/summary` — aggregate counts only; no row-level applicant fields.
- `PATCH /api/admin/applications/{id}/status` — JSON `{ "status": "shortlisted" }`; allowed values are `new`, `shortlisted`, `accepted`, `waitlist`, `rejected`.
- `POST /api/admin/applications/{id}/tickets` — creates one opaque ticket per confirmed participant in an accepted group and queues ticket email jobs. Requires `TICKETS_ENABLED=true` and a 32-byte base64 `APP_ENCRYPTION_KEY`.
- `POST /api/admin/check-in` — JSON `{ "ticket": "..." }`; claims an active ticket once. Requires the same admin bearer token and `TICKETS_ENABLED=true`.

Organizer routes require `Authorization: Bearer <ADMIN_API_TOKEN>`. Use a long random secret, HTTPS, and a private secret store. This is a temporary API access gate, not a finished multi-user admin login/session system. Do not expose the token in browser JavaScript or ship this interface to organizers as-is. The `admin_users` table is reserved for a future individual-account implementation and is not wired to authentication yet.

The confirmation endpoint assumes a separate trusted sender creates a cryptographically random token, persists only its SHA-256 hash in `confirmation_tokens`, and sends the raw token to the participant. Confirmation-token issuance and email delivery are not implemented yet. Do not enable intake until submission, consent capture, token issuance, and delivery are connected and reviewed.

## Email, tickets, and check-in (step 8 foundation)

Apply `database/migrations/002_email_tickets.sql` after migration 001. Ticket issuance is disabled by default; when enabled, it only issues for an accepted group with exactly three confirmed participants. Changing the group out of `accepted` cancels its unused tickets. Raw ticket secrets are stored only as SHA-256 hashes in `tickets`; a separately encrypted copy is placed in the outbox so a future sender can deliver it. Set `APP_ENCRYPTION_KEY` to base64 of 32 random bytes and protect/back it up separately from the database. The outbox currently has no sender/worker or approved German templates, so jobs remain queued and no messages are sent. QR rendering/scanning UI and attendance confirmation are also pending. Check-in is an atomic one-time claim through the protected API; it currently records no individual admin identity because step 7 authentication is still a shared bearer token.

`EMAIL_SENDING_ENABLED=false`, `EMAIL_TEST_MODE=true`, and `TICKETS_ENABLED=false` are safe defaults. Do not enable ticket issuance until SMTP, message content, ticket presentation/QR design, event facts, retention rules, hosting, and legal approvals are settled. The check-in endpoint does not itself verify that the host is serving HTTPS; production must enforce TLS at the web server.

## Retention (step 9 foundation)

`php backend/bin/retention-cleanup.php` is a dry run. It requires `RETENTION_DELETE_BEFORE_UTC` and reports only the number of eligible applications. Actual deletion additionally requires the explicit `--execute` argument and `RETENTION_APPROVED=true`; only set that flag after documented approval. Deletion cascades across application-related participant, consent, confirmation, email-queue, and ticket data and writes a minimal aggregate audit record. It does not configure a schedule or decide a retention period. See `planning/step-9-data-handling.md` for the pending decisions and operating checklist.

`APP_APPLICATIONS_ENABLED` defaults to false. There is deliberately no public application-submission route in this step. The current landing-page form remains a local preview.

## Migration

Apply `database/migrations/001_initial_schema.sql` and then `database/migrations/002_email_tickets.sql` only after confirming the target MySQL version and reviewing the schema with the data owner. They contain no production defaults or applicant data. No migration runner is included yet.

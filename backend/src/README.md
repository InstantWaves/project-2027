# Backend API foundation

The API uses PHP 8.1+ with PDO MySQL. Copy `.env.example` to a private environment file and configure secrets only in the host's secret store. Never commit real values.

## Routes added in step 7

- `GET /api/health` — process health only; it does not check database readiness.
- `POST /api/confirm-email` — JSON `{ "token": "...", "confirm": true }`; consumes a matching unexpired, unused SHA-256 token hash and confirms that participant.
- `GET /api/admin/applications?status=new` — organizer list, optionally filtered by status; returns up to 500 records.
- `PATCH /api/admin/applications/{id}/status` — JSON `{ "status": "shortlisted" }`; allowed values are `new`, `shortlisted`, `accepted`, `waitlist`, `rejected`.

Organizer routes require `Authorization: Bearer <ADMIN_API_TOKEN>`. Use a long random secret, HTTPS, and a private secret store. This is a temporary API access gate, not a finished multi-user admin login/session system. Do not expose the token in browser JavaScript or ship this interface to organizers as-is. The `admin_users` table is reserved for a future individual-account implementation and is not wired to authentication yet.

The confirmation endpoint assumes a separate trusted sender creates a cryptographically random token, persists only its SHA-256 hash in `confirmation_tokens`, and sends the raw token to the participant. Token issuance and email delivery are not implemented yet (step 8). Do not enable intake until submission, consent capture, token issuance, and delivery are connected and reviewed.

`APP_APPLICATIONS_ENABLED` defaults to false. There is deliberately no public application-submission route in this step. The current landing-page form remains a local preview.

## Migration

Apply `database/migrations/001_initial_schema.sql` only after confirming the target MySQL version and reviewing the schema with the data owner. It contains no production defaults or applicant data. No migration runner is included yet.

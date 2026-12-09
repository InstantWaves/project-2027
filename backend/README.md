# Backend API

See [src/README.md](src/README.md) for routes, configuration, migration instructions, and operating limits. The backend is an implementation foundation only: PHP/MySQL runtime verification, individual admin accounts, application submission, confirmation-token issuance, and outbound email are still missing. Public application intake, email sending, and ticket issuance remain disabled by default.

The API health route only confirms PHP can respond. It does not check database or service readiness. Never put secrets in `backend/public/` or commit a filled-in `.env` file.

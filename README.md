# project-2027

Planning and application project for the Hamburg Group Hangouts Comedy Night.

## Project status

A German-language landing page and multi-step application preview are implemented in the React frontend. The preview does not save or send applicant data. The event flow, date/venue/capacity, brand assets, legal wording, hosting compatibility, and data-retention decisions remain subject to confirmation.

## Repository layout

- `planning/` — project decisions, specifications, and open items.
- `frontend/` — React + TypeScript app built with Vite.
- `backend/` — standalone PHP REST API scaffold.
- `database/migrations/` — planned MySQL schema migrations.
- `deployment/` — hosting/release notes, pending provider verification.
- `docs/` — local development and operations notes.

## Frontend development

Requirements: Node.js 20.19+ (or 22.12+) and npm. From `frontend/`:

```sh
npm install
npm run dev
```

The page currently uses temporary neutral styling, provisional event details, and placeholder host/venue artwork. The form performs client-side preview validation only and explicitly does not submit personal data.

## Backend development

PHP, Composer, and MySQL are not installed in the current development environment. The target host's PHP/MySQL versions and extensions are also unverified. When PHP is available, start the local API shell from the repository root with:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

The PHP shell exposes only `GET /api/health`; it does not yet accept applications, connect to MySQL, or send email.

## Configuration and secrets

`backend/.env.example` and `frontend/.env.example` contain non-secret examples. Keep real credentials out of Git. Variables prefixed with `VITE_` are delivered to browser code and must never contain secrets.

## Remaining launch gates

- Confirm the Hamburg visitor journey, event details, venue, capacity, and schedule.
- Verify approved EU hosting, PHP/MySQL runtime, SMTP limits, cron, backup, and private storage capabilities.
- Obtain approved Tinder brand assets, page/email copy, and legal text/consent decisions.
- Implement the API, database persistence, participant confirmations, admin operations, email, tickets, and check-in.
- Keep the form in preview mode until the data flow, approvals, and operational controls are ready.

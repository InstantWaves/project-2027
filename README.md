# project-2027

Planning and application scaffold for the Hamburg Group Hangouts Comedy Night.

## Project status

Implementation has started with the React + TypeScript frontend scaffold and a minimal PHP API entry point. The Hamburg event flow, date/venue/capacity, brand assets, legal wording, hosting compatibility, and data retention decisions remain subject to confirmation. No applicant data or production credentials belong in this repository.

## Repository layout

- `planning/` — approved/planned project documents and open decisions.
- `frontend/` — React + TypeScript app built with Vite.
- `backend/` — standalone PHP REST API scaffold.
- `database/migrations/` — MySQL schema migration location; schema work follows the step 3 decisions and host compatibility confirmation.
- `deployment/` — hosting and release instructions, to be completed after provider verification.
- `docs/` — development and operations notes.

## Frontend development

Requirements: Node.js 20.19+ (or 22.12+) and npm. The current local environment has Node.js 20.19.4 and npm 10.8.2.

```sh
cd frontend
npm install
npm run dev
```

The Vite starter UI is still present; event page design and application functionality have not been implemented.

## Backend development

A PHP runtime and Composer are not installed in the current development environment. The target host's PHP version and extensions also remain unverified. Once PHP is available, a local development server can be started from the repository root with:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

The scaffold currently exposes only `GET /api/health`; it does not connect to a database or send email. Install PHP dependencies only after the supported host runtime is confirmed.

## Configuration and secrets

Copy `backend/.env.example` to a private local `.env` when backend configuration is implemented. Keep real credentials out of Git. Variables prefixed with `VITE_` are delivered to browser code and must never contain secrets.

## Current limitations

- PHP, Composer, and MySQL are unavailable locally, so the PHP runtime, dependencies, migrations, and database connection cannot yet be exercised.
- Host compatibility, domain, SMTP limits, approved Tinder branding, event details, legal copy, consent wording, and retention instructions are still pending.
- No production service has been configured and no real emails have been sent.

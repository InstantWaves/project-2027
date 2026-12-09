# project-2027

Hamburg Group Hangouts Comedy Night landing-page and application-platform project.

## Current state

The React site is a German-language preview with a local-only application flow. It does not submit or store real applications. PHP API and MySQL schema foundations exist for confirmations, organizer status changes, aggregate reporting, ticket queues, check-in, and retention; those backend paths are not runtime-verified and several supporting flows are incomplete. Do not collect real applicant data or deploy this as a live application service yet.

## Check the website locally

Requirements: Node.js 20.19+ (or 22.12+) and npm. From `frontend/`:

```sh
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`). The application form is preview-only; use fictional information. To create and view a production-style frontend build:

```sh
npm run build
npm run preview
```

`npm run build` was run successfully in this checkout on 9 December 2026. It runs TypeScript project checks and builds static frontend assets into `frontend/dist/`.

## Backend status

PHP 8.1+, PDO MySQL, and a compatible MySQL server are required. They are unavailable in the current development environment. The API server can be started from the repository root when PHP is installed:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

Then check the process-only health route at `http://127.0.0.1:8080/api/health`. It does not prove that the database, mail, tickets, or organizer authentication are ready. Apply migrations 001 and 002 only to an approved development database after verifying host compatibility. See [backend/src/README.md](backend/src/README.md) and [planning/step-10-verification-and-launch.md](planning/step-10-verification-and-launch.md).

## Repository map

- `frontend/` — React + TypeScript + Vite site preview.
- `backend/` — PHP API foundation and guarded retention command.
- `database/migrations/` — ordered MySQL schema migrations.
- `planning/` — project requirements, open decisions, and readiness.
- `deployment/` — host and release gates.

Keep real secrets, applicant data, exports, and private media out of Git. Never put secrets in `VITE_*` variables; they are public browser code.

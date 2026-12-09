# Step 5 — Application scaffold

**Status:** Coding has started; frontend scaffold and minimal API shell created. Backend/database integration is blocked on the local toolchain and hosting compatibility checks.

## Created

- Writable Git checkout at `project-2027/` connected to the existing GitHub `main` branch.
- React + TypeScript frontend scaffold using the official Vite `react-ts` template.
- Installed npm dependencies and created the lockfile.
- Root README and `.gitignore`; frontend API URL example and backend environment-variable example with empty secret fields.
- Standalone PHP API directory, router, and a non-sensitive `GET /api/health` endpoint.
- Database migration and deployment placeholder documentation.

## Environment check

- Node.js: `20.19.4`; npm: `10.8.2`.
- PHP, Composer, and MySQL CLI are unavailable locally.
- Current Vite guidance requires Node.js `20.19+` or `22.12+`; the installed Node.js meets that documented minimum. Verify again if the toolchain changes.
- The target shared-host PHP/MySQL versions and extensions are still unknown.

## Not implemented

- Landing page, event copy, approved branding, application form, database schema, API validation, mail, admin, tickets, analytics, or production hosting.
- PHPMailer and QR libraries have not been selected or installed pending host-runtime verification.
- No real SMTP configuration, event facts, credentials, applicant data, or legal wording have been added.
- No tests or production build were run.

## Coding start

Coding began in step 5 with repository/application scaffolding. Step 6 is the first planned step for implementing the public landing page and application flow. No visual or application features are implemented yet.

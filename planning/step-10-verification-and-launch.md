# Step 10 — Verification and launch readiness

**Status:** Local frontend build verified; backend, staging, and production verification remain open. No deployment has been performed.

## Checks completed in this environment

- `npm run build` in `frontend/` completed successfully on 9 December 2026. This runs the TypeScript build checks and generates the Vite production assets.
- `npm run preview -- --host 127.0.0.1` served the generated page; a local HTTP fetch returned the expected German landing-page HTML.
- `git diff --check` completed for the step 10 documentation changes.

PHP, Composer, and MySQL are unavailable here. No backend runtime, database migration, email provider, admin auth, or ticket check-in test was possible. This is not a production security review.

## How to view the current site

From a checkout with Node.js 20.19+ or 22.12+ and npm installed:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL Vite prints, normally `http://localhost:5173`. The application form is preview-only and does not transmit or store information. Use fictional entries.

To inspect the production frontend build locally:

```sh
npm run build
npm run preview
```

## Backend check, when PHP is installed

From the repository root:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

Open `http://127.0.0.1:8080/api/health` or run:

```sh
curl -i http://127.0.0.1:8080/api/health
```

Expected response: HTTP 200 with `{"status":"ok"}`. This checks only that PHP can serve the health route; it does not check database or feature readiness. Protected routes require a deliberately configured local `ADMIN_API_TOKEN` and a compatible development database. Do not put secrets in Git or the browser frontend.

## Remaining release gates

- Final event date/time, venue, address, capacity, visitor flow, launch schedule, and responsible event approver.
- Approved brand/copy assets and legal decisions, including privacy notice, consent wording, retention, data-subject requests, filming/image use, and controller/processor roles.
- Selected host/domain; verify PHP/MySQL versions, EU location, TLS, secret storage, cron, backups, recovery, and SMTP configuration.
- Finish step 7: individual organizer accounts/roles, admin UI, application CSV export, capacity controls, confirmation-token issuance, and a production-ready auth model.
- Finish step 8: approved email templates and sender/worker, safe test delivery, QR ticket display/scanner UI, and event-day rehearsal.
- Finish step 9: rights-request workflow and approved retention schedule; rehearse a dry run and review backups/log retention.
- Install runtime dependencies on staging; apply migrations in order; run backend checks and security review; test error/retry cases; rehearse backup restore.
- Obtain explicit launch approval, then configure DNS/deploy and verify the live site and rollback plan.

Until these gates are closed, the site is a reviewable prototype and must not collect real applications.

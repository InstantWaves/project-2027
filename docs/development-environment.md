# Development environment

The frontend scaffold was generated with Vite's official `react-ts` template. Vite's current getting-started guide lists Node.js 20.19+ or 22.12+ as the runtime requirement; the available Node.js runtime is 20.19.4.

## Frontend

From `frontend/`:

```sh
npm install
npm run dev
```

The Vite development server proxies `/api` requests to `http://127.0.0.1:8080`.

## PHP API

PHP and Composer are not installed locally. Once PHP is available, from the repository root:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

The API now includes unverified confirmation, organizer, reporting, ticket, and check-in foundations. `GET /api/health` is process-only and does not check MySQL. Check runtime compatibility and review configuration before using any protected route. Public intake and outbound email remain disabled.

## Database

MySQL is not installed locally. The database server version and production host have not been verified. Review and apply migrations 001 and 002 only on a compatible, disposable development database first; there is no migration runner or rollback tooling.

Never commit `.env` files, credentials, applicant records, email exports, or private media. `VITE_*` values are bundled into browser code and must not contain secrets.

# Frontend

React + TypeScript landing-page and application-flow preview, built with Vite.

## Start the frontend

```sh
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to `http://127.0.0.1:8080`. Start the PHP API from the repository root when PHP is installed:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

The current application form is preview-only. It validates entries in the browser and does not transmit or persist them. Do not enter real participant information.

Design tokens and event values are temporary. Replace them only after Tinder and the event owners approve the branding and final facts. `VITE_*` variables are public browser configuration, never secrets.

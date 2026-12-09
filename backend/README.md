# PHP API scaffold

This is a standalone PHP API entry point, separate from the Vite frontend. It currently has one non-sensitive route, `GET /api/health`, and does not access MySQL, SMTP, or personal data.

PHP and Composer are not installed in the current development environment. The production PHP version/extensions and shared-host routing behavior must be confirmed before selecting package versions or deploying. PHPMailer, a QR-code package, API routes, authentication, and database access are not implemented yet.

After installing a compatible PHP runtime, run the local server from the repository root:

```sh
php -S 127.0.0.1:8080 backend/router.php
```

Do not place uploads or secrets in `backend/public/`.

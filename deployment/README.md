# Deployment readiness

**Deployment is not authorized or ready.** No production host, domain, DNS change, live deployment, or real applicant-data processing has been configured.

Before a staging or production release, record and verify:

- Hosting account, data region, PHP 8.1+ and PDO MySQL compatibility, database version, TLS, routing, secret storage, backups, and restore procedure.
- Domain/DNS owner and approved staging/production hostnames.
- Final event date/time, venue/address, capacity, visitor flow, deadlines, and application/selection schedule.
- Approved brand assets, site copy, email templates, privacy notice, consent wording, retention period, and rights-request procedure.
- Individual organizer accounts and roles; replace the temporary shared bearer token before any staff use.
- Database migration review on a disposable staging database; runtime/API/security checks; email test delivery; ticket and check-in rehearsal; backup/restore test.
- Named operational owners for applicant requests, email failures, incidents, event-day scanning, and cleanup.

Keep application intake, email sending, and ticket issuance disabled until the relevant product, legal, host, and operational approvals are recorded. Do not make DNS changes or deploy from this repository until those checks are complete.

# Step 9 — Privacy-conscious reporting and data handling

**Status:** Technical groundwork drafted; retention period, privacy notice, legal basis, controller/processor roles, and operational owners still require approval. This document is not legal advice or an approved privacy policy.

## Reporting

The authenticated `GET /api/admin/reporting/summary` route returns aggregate counts only: applications by status, total/confirmed participants, and ticket totals by state. It does not include names, email addresses, group stories, or row-level identifiers. Use this summary for operational reporting. It is not a public endpoint and is protected by the current interim shared bearer token.

## Retention and deletion controls

`backend/bin/retention-cleanup.php` counts eligible applications by a configured UTC cutoff in dry-run mode. It deletes nothing unless both `--execute` is passed and `RETENTION_APPROVED=true` is present. The cutoff is mandatory, must be in the past, and must be provided as `RETENTION_DELETE_BEFORE_UTC`. Deleting an application cascades to its participants, consent records, confirmation tokens, email queue rows, and tickets; audit rows retain only their aggregate/action record with the application reference set to null.

The script does not set a retention period or schedule itself. Keep `RETENTION_APPROVED=false` and the cutoff empty until the data owner and legal approver document the purpose-specific schedule, campaign end point, exceptions, and deletion owner. Run a dry run and review the count immediately before any approved execution. Backups and SMTP/provider logs need separate retention handling.

## Operating checklist before collecting personal data

- Approve the purpose, lawful basis, privacy notice, controller/processor roles, and any processor agreements.
- Approve the exact participant fields and consent/acknowledgement wording; remove fields that are not needed.
- Name an owner for access, correction, export, deletion/objection requests and define identity verification and response handling.
- Approve retention periods by data category, including applications, email logs, tickets/check-in records, backups, and support records.
- Restrict admin access, use individual accounts and least privilege, protect encryption keys separately from the database, and define breach/incident handling.
- Confirm database, hosting, email, backups, and any other processors meet the approved location and transfer requirements.
- Keep production analytics off unless the tracking and consent approach has been approved.

No applicant data or credentials belong in this repository. Do not copy production records into development or issue a report containing row-level data for general campaign reporting.

# Step 2 — Hosting, brand, and legal readiness

**Status:** Readiness review prepared; external account and approval checks remain open  
**Scope:** Planning only. No hosting account, DNS, brand asset, legal system, or production setting was changed.

## What the supplied materials establish

- **Hosting preference:** existing SiteGround or one.com infrastructure; verify the selected host before deployment.
- **Hosting constraints:** standard shared hosting; standalone PHP API and MySQL; approved EU-based production data hosting; HTTPS; protected server-side configuration; no WordPress modification; avoid paid APIs and external services; target €0 additional infrastructure costs.
- **Email:** PHPMailer over existing approved SMTP; SMTP limits and campaign volume need verification; real campaign email must not be sent during development.
- **Brand:** Tinder is expected to provide brand guidelines, logos, colors, and fonts. Use temporary tokens and placeholders until those arrive. All page content and emails require written Tinder approval.
- **Legal/privacy:** the PDF says Tinder and Instantwaves must resolve controller/processor roles and an agreement; legal points are to be reviewed by their jurists. The technical brief calls for EU hosting, data minimisation, retention/deletion, consent records, and privacy-conscious tracking. Thirty days after campaign end is only a proposed retention period, not an approved policy.
- **Domain:** not specified. The PDF explicitly lists the domain as an open question.
- **User-confirmed scope fact:** this website is for the Hamburg event. The venue, date, and visitor workflow remain provisional or unresolved as recorded in step 1.

## Verification matrix

| Area | Evidence to collect | Current state | Gate before implementation/deployment |
|---|---|---|---|
| Host/provider and plan | Provider, plan name, server region, account owner, staging availability | SiteGround or one.com suggested; specific account/plan unknown | Confirm provider and EU region from account/contract or provider settings. |
| PHP runtime | PHP version, enabled extensions, limits, HTTPS support | Not supplied | Check compatibility with the chosen PHP libraries and API design. |
| MySQL | Version, database/user creation, charset/collation, connection policy, backup/restore | Not supplied | Verify schema, least-privilege credentials, backups, and recovery path. |
| Cron and background work | Cron availability, frequency limits, runtime limits | Not supplied | Confirm email queue/retry and scheduled jobs can run, or revise MVP. |
| SMTP | Approved host, sender/reply-to, authentication method, sending limits, bounce/error visibility | Existing approved SMTP is mentioned; details unknown | Run only a controlled test to an approved test recipient after credentials and authorization are provided. |
| Upload storage | Private path outside web root, size limits, MIME inspection, video duration handling, malware scanning/equivalent | Not supplied | If secure private storage/processing cannot be supported, remove uploads from MVP or treat as a blocker. |
| Domain and DNS | Final domain, ownership, DNS manager, TLS certificate, production/staging hostnames | Unresolved in PDF | Confirm ownership and approval before DNS changes. |
| GitHub | Organization repository and authorized write access | Repository URL supplied; current authenticated account was denied push (HTTP 403) | Grant write permission or authenticate with an authorized account before remote delivery. |
| Brand assets | Current Tinder brand guidelines, approved logos, colors, fonts, app link, approved imagery | Awaiting Tinder | Do not invent final branded assets. Use clearly marked placeholders in future design work. |
| Copy and email approval | Named approver(s), approval channel, final event facts, email copy sign-off | Tinder written approval required; names/workflow unknown | No public copy or real campaign email until approval. |
| Legal/privacy | Controller/processor decision, DPA, privacy notice, terms, consent wording, filming release, cookie/tracking decision, retention/deletion instruction | Open; legal team to decide | Do not present legal text or compliance status as final. Disable non-essential tracking until approved. |
| Operations | Admin/staff roles, MFA expectations, incident contact, backup owner, data request/delete owner | Not supplied | Define responsible people before collecting real applicant data. |

## Open inputs to request from project owners

1. Name the selected SiteGround/one.com account and provide read-only evidence of server region, PHP/MySQL versions, cron capability, SMTP limits, TLS, backups, and private storage options. Credentials should be shared only through an approved secret manager, never in this document or Git.
2. Confirm the final domain and who controls its DNS. Identify who can authorize staging and production changes.
3. Supply official Tinder brand guidelines, logo/font/color assets, approved images, Group Hangouts app link, and the relevant UI mockup referenced by the PDF.
4. Name approvers for event facts, brand, page copy, email templates, legal documents, tracking, and launch.
5. Have the responsible legal stakeholders decide controller/processor roles, DPA, final participant consent statements, filming/image-release process, cookie/analytics behavior, retention schedule, and deletion/withdrawal workflow.
6. Confirm whether private media uploads are required for launch. If yes, verify the host can safely store and serve them only to authorized admins.
7. Resolve the visitor journey and custom-platform scope from step 1 before selecting hosting features and implementation priorities.

## Decision log

- No host, domain, brand asset, legal wording, data retention period, or consent requirement has been approved in this review.
- The €0 additional-infrastructure target is a constraint to validate, not a confirmed cost estimate.
- The repository push is currently blocked by GitHub authorization for the available account. A local commit exists in the temporary clone; remote access requires repository write permission or authorized credentials.

## Step tracking

The project plan has 10 steps. Steps 1 and 2 have planning deliverables. Step 2's checklist is ready, but verification against external hosting and approval records remains pending. **Completed: 2 of 10. Remaining: 8.**

## Next step

Step 3 should define the MVP and data model using the confirmed Hamburg visitor journey, while marking optional features and external dependencies that remain undecided.

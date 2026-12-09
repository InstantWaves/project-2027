# Database migrations

Migration `001_initial_schema.sql` defines the initial application, participant, consent, confirmation-token, admin-user, and audit-log tables. Migration `002_email_tickets.sql` adds the transactional email outbox and individual opaque tickets. Neither contains seed data. Apply in numeric order after confirming target MySQL compatibility and approvals. No migration runner or rollback is provided yet.

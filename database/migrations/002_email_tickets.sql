-- Step 8 additions. Apply after 001_initial_schema.sql.
-- No emails or tickets are created by this migration.
CREATE TABLE email_queue (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  participant_id BIGINT UNSIGNED NOT NULL,
  message_type ENUM('application_received','accepted','waitlist','rejected','event_reminder','ticket') NOT NULL,
  template_version VARCHAR(80) NOT NULL,
  recipient_email VARCHAR(254) NOT NULL,
  payload_json JSON NOT NULL,
  status ENUM('queued','sending','sent','failed') NOT NULL DEFAULT 'queued',
  attempt_count TINYINT UNSIGNED NOT NULL DEFAULT 0,
  dedupe_key CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  last_error_code VARCHAR(80) NULL,
  sent_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_email_dedupe (dedupe_key),
  INDEX idx_email_queue_work (status, created_at),
  CONSTRAINT fk_email_participant FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE tickets (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  participant_id BIGINT UNSIGNED NOT NULL,
  ticket_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  status ENUM('active','cancelled','checked_in') NOT NULL DEFAULT 'active',
  issued_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  checked_in_at DATETIME NULL,
  checked_in_by BIGINT UNSIGNED NULL,
  UNIQUE KEY uq_ticket_hash (ticket_hash),
  UNIQUE KEY uq_ticket_participant (participant_id),
  CONSTRAINT fk_ticket_participant FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE,
  CONSTRAINT fk_ticket_checker FOREIGN KEY (checked_in_by) REFERENCES admin_users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

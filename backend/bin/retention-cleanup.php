<?php
declare(strict_types=1);

require_once __DIR__ . '/../src/bootstrap.php';

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "CLI only.\n");
    exit(1);
}

$execute = in_array('--execute', $argv, true);
$cutoffText = getenv('RETENTION_DELETE_BEFORE_UTC') ?: '';
$cutoff = DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $cutoffText, new DateTimeZone('UTC'));
$dateErrors = DateTimeImmutable::getLastErrors();
if ($cutoffText === '' || !$cutoff || ($dateErrors !== false && ($dateErrors['warning_count'] > 0 || $dateErrors['error_count'] > 0)) || $cutoff->format('Y-m-d H:i:s') !== $cutoffText || $cutoff >= new DateTimeImmutable('now', new DateTimeZone('UTC'))) {
    fwrite(STDERR, "Configure RETENTION_DELETE_BEFORE_UTC as a past UTC timestamp (YYYY-MM-DD HH:MM:SS).\n");
    exit(2);
}
if ($execute && getenv('RETENTION_APPROVED') !== 'true') {
    fwrite(STDERR, "Deletion blocked. Set RETENTION_APPROVED=true only after the retention policy and cutoff are approved.\n");
    exit(3);
}

try {
    $pdo = database();
    $count = $pdo->prepare('SELECT COUNT(*) FROM group_applications WHERE created_at < :cutoff');
    $count->execute(['cutoff' => $cutoffText]);
    $eligible = (int) $count->fetchColumn();
    if (!$execute) {
        fwrite(STDOUT, json_encode(['mode' => 'dry_run', 'cutoff_utc' => $cutoffText, 'applications_eligible' => $eligible], JSON_PRETTY_PRINT) . PHP_EOL);
        exit(0);
    }

    $pdo->beginTransaction();
    $delete = $pdo->prepare('DELETE FROM group_applications WHERE created_at < :cutoff');
    $delete->execute(['cutoff' => $cutoffText]);
    $deleted = $delete->rowCount();
    $audit = $pdo->prepare("INSERT INTO audit_logs (action, detail_json) VALUES ('retention_cleanup', :detail)");
    $audit->execute(['detail' => json_encode(['cutoff_utc' => $cutoffText, 'applications_deleted' => $deleted], JSON_THROW_ON_ERROR)]);
    $pdo->commit();
    fwrite(STDOUT, json_encode(['mode' => 'executed', 'cutoff_utc' => $cutoffText, 'applications_deleted' => $deleted], JSON_PRETTY_PRINT) . PHP_EOL);
} catch (Throwable $error) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) $pdo->rollBack();
    error_log('Retention cleanup failed.');
    fwrite(STDERR, "Cleanup failed. Check server logs; no credentials or personal data were printed.\n");
    exit(4);
}

<?php
declare(strict_types=1);

require_once __DIR__ . '/../src/bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

if ($method === 'GET' && $path === '/api/health') {
    jsonResponse(200, ['status' => 'ok']);
}

if ($method === 'POST' && $path === '/api/confirm-email') {
    $body = readJsonBody();
    $token = $body['token'] ?? '';
    if (($body['confirm'] ?? false) !== true || !is_string($token) || strlen($token) < 32 || strlen($token) > 256) {
        jsonResponse(400, ['error' => 'invalid_request']);
    }
    $pdo = database();
    $pdo->beginTransaction();
    $query = $pdo->prepare('SELECT id, participant_id FROM confirmation_tokens WHERE token_hash = :hash AND used_at IS NULL AND expires_at > UTC_TIMESTAMP() FOR UPDATE');
    $query->execute(['hash' => hash('sha256', $token)]);
    $record = $query->fetch();
    if (!$record) {
        $pdo->rollBack();
        jsonResponse(400, ['error' => 'invalid_or_expired_token']);
    }
    $pdo->prepare('UPDATE participants SET email_confirmed_at = UTC_TIMESTAMP() WHERE id = :id')->execute(['id' => $record['participant_id']]);
    $pdo->prepare('UPDATE confirmation_tokens SET used_at = UTC_TIMESTAMP() WHERE id = :id')->execute(['id' => $record['id']]);
    $pdo->commit();
    jsonResponse(200, ['status' => 'confirmed']);
}

if (str_starts_with((string) $path, '/api/admin/')) {
    requireAdmin();
    $pdo = database();

    if ($method === 'GET' && $path === '/api/admin/applications') {
        $status = $_GET['status'] ?? null;
        $allowed = ['new', 'shortlisted', 'accepted', 'waitlist', 'rejected'];
        if ($status !== null && !in_array($status, $allowed, true)) jsonResponse(400, ['error' => 'invalid_status']);
        $sql = 'SELECT a.id, a.group_name, a.status, a.story, a.created_at, p.id AS participant_id, p.position, p.first_name, p.last_name, p.email, p.age, p.email_confirmed_at FROM group_applications a LEFT JOIN participants p ON p.application_id = a.id';
        $params = [];
        if ($status !== null) { $sql .= ' WHERE a.status = :status'; $params['status'] = $status; }
        $sql .= ' ORDER BY a.created_at DESC, a.id, p.position LIMIT 500';
        $query = $pdo->prepare($sql);
        $query->execute($params);
        jsonResponse(200, ['applications' => $query->fetchAll()]);
    }

    if ($method === 'GET' && $path === '/api/admin/reporting/summary') {
        $statusCounts = $pdo->query('SELECT status, COUNT(*) AS application_count FROM group_applications GROUP BY status ORDER BY status')->fetchAll();
        $participants = $pdo->query('SELECT COUNT(*) AS total, SUM(email_confirmed_at IS NOT NULL) AS confirmed FROM participants')->fetch();
        $tickets = $pdo->query("SELECT COUNT(*) AS issued, SUM(status = 'active') AS active, SUM(status = 'cancelled') AS cancelled, SUM(status = 'checked_in') AS checked_in FROM tickets")->fetch();
        jsonResponse(200, [
            'generated_at_utc' => gmdate('Y-m-d\\TH:i:s\\Z'),
            'applications_by_status' => $statusCounts,
            'participants' => ['total' => (int) ($participants['total'] ?? 0), 'email_confirmed' => (int) ($participants['confirmed'] ?? 0)],
            'tickets' => [
                'issued' => (int) ($tickets['issued'] ?? 0),
                'active' => (int) ($tickets['active'] ?? 0),
                'cancelled' => (int) ($tickets['cancelled'] ?? 0),
                'checked_in' => (int) ($tickets['checked_in'] ?? 0),
            ],
        ]);
    }

    if ($method === 'PATCH' && preg_match('~^/api/admin/applications/(\d+)/status$~', (string) $path, $match)) {
        $body = readJsonBody();
        $status = $body['status'] ?? '';
        $allowed = ['new', 'shortlisted', 'accepted', 'waitlist', 'rejected'];
        if (!in_array($status, $allowed, true)) jsonResponse(400, ['error' => 'invalid_status']);
        $id = (int) $match[1];
        $pdo->beginTransaction();
        $query = $pdo->prepare('SELECT status FROM group_applications WHERE id = :id FOR UPDATE');
        $query->execute(['id' => $id]);
        $previous = $query->fetchColumn();
        if ($previous === false) { $pdo->rollBack(); jsonResponse(404, ['error' => 'not_found']); }
        $pdo->prepare('UPDATE group_applications SET status = :status WHERE id = :id')->execute(['status' => $status, 'id' => $id]);
        if ($status !== 'accepted') {
            $pdo->prepare("UPDATE tickets t JOIN participants p ON p.id = t.participant_id SET t.status = 'cancelled' WHERE p.application_id = :id AND t.status = 'active'")->execute(['id' => $id]);
        }
        $audit = $pdo->prepare("INSERT INTO audit_logs (action, application_id, detail_json) VALUES ('application_status_changed', :id, :detail)");
        $audit->execute(['id' => $id, 'detail' => json_encode(['from' => $previous, 'to' => $status])]);
        $pdo->commit();
        jsonResponse(200, ['id' => $id, 'status' => $status]);
    }

    if ($method === 'POST' && preg_match('~^/api/admin/applications/(\d+)/tickets$~', (string) $path, $match)) {
        if (getenv('TICKETS_ENABLED') !== 'true') jsonResponse(403, ['error' => 'tickets_disabled']);
        $id = (int) $match[1];
        $pdo->beginTransaction();
        $groupQuery = $pdo->prepare('SELECT status FROM group_applications WHERE id = :id FOR UPDATE');
        $groupQuery->execute(['id' => $id]);
        if ($groupQuery->fetchColumn() !== 'accepted') { $pdo->rollBack(); jsonResponse(409, ['error' => 'application_not_accepted']); }
        $peopleQuery = $pdo->prepare('SELECT id, email FROM participants WHERE application_id = :id ORDER BY position FOR UPDATE');
        $peopleQuery->execute(['id' => $id]);
        $people = $peopleQuery->fetchAll();
        if (count($people) !== 3) {
            $pdo->rollBack(); jsonResponse(409, ['error' => 'participants_incomplete']);
        }
        $confirmed = $pdo->prepare('SELECT COUNT(*) FROM participants WHERE application_id = :id AND email_confirmed_at IS NOT NULL');
        $confirmed->execute(['id' => $id]);
        if ((int) $confirmed->fetchColumn() !== 3) { $pdo->rollBack(); jsonResponse(409, ['error' => 'participants_unconfirmed']); }
        $key = base64_decode((string) (getenv('APP_ENCRYPTION_KEY') ?: ''), true);
        if (!is_string($key) || strlen($key) !== 32) { $pdo->rollBack(); jsonResponse(503, ['error' => 'service_unavailable']); }
        $issued = [];
        foreach ($people as $person) {
            $existing = $pdo->prepare('SELECT id FROM tickets WHERE participant_id = :id');
            $existing->execute(['id' => $person['id']]);
            if ($existing->fetchColumn()) continue;
            $ticket = rtrim(strtr(base64_encode(random_bytes(32)), '+/', '-_'), '=');
            $pdo->prepare("INSERT INTO tickets (participant_id, ticket_hash) VALUES (:participant, :hash)")->execute([
                'participant' => $person['id'], 'hash' => hash('sha256', $ticket),
            ]);
            $nonce = random_bytes(12);
            $tag = '';
            $cipher = openssl_encrypt($ticket, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $nonce, $tag);
            if (!is_string($cipher)) { $pdo->rollBack(); jsonResponse(503, ['error' => 'service_unavailable']); }
            $payload = json_encode(['encrypted_ticket' => base64_encode($nonce . $tag . $cipher)], JSON_THROW_ON_ERROR);
            $dedupe = hash('sha256', 'ticket:' . $person['id']);
            $pdo->prepare("INSERT INTO email_queue (participant_id, message_type, template_version, recipient_email, payload_json, dedupe_key) VALUES (:participant, 'ticket', :version, :email, :payload, :dedupe)")->execute([
                'participant' => $person['id'], 'version' => getenv('EMAIL_TEMPLATE_VERSION') ?: 'draft-1',
                'email' => $person['email'], 'payload' => $payload, 'dedupe' => $dedupe,
            ]);
            $issued[] = (int) $person['id'];
        }
        $audit = $pdo->prepare("INSERT INTO audit_logs (action, application_id, detail_json) VALUES ('tickets_issued', :id, :detail)");
        $audit->execute(['id' => $id, 'detail' => json_encode(['participant_count' => count($issued)])]);
        $pdo->commit();
        jsonResponse(200, ['status' => 'queued', 'tickets_queued' => count($issued)]);
    }

    if ($method === 'POST' && $path === '/api/admin/check-in') {
        if (getenv('TICKETS_ENABLED') !== 'true') jsonResponse(403, ['error' => 'tickets_disabled']);
        $body = readJsonBody();
        $ticket = $body['ticket'] ?? '';
        if (!is_string($ticket) || strlen($ticket) < 32 || strlen($ticket) > 128) jsonResponse(400, ['error' => 'invalid_ticket']);
        $pdo->beginTransaction();
        $claim = $pdo->prepare("UPDATE tickets SET status = 'checked_in', checked_in_at = UTC_TIMESTAMP() WHERE ticket_hash = :hash AND status = 'active'");
        $claim->execute(['hash' => hash('sha256', $ticket)]);
        if ($claim->rowCount() !== 1) { $pdo->rollBack(); jsonResponse(409, ['error' => 'invalid_or_used_ticket']); }
        $audit = $pdo->prepare("INSERT INTO audit_logs (action, application_id, detail_json) SELECT 'ticket_checked_in', p.application_id, JSON_OBJECT('participant_id', p.id) FROM tickets t JOIN participants p ON p.id = t.participant_id WHERE t.ticket_hash = :hash");
        $audit->execute(['hash' => hash('sha256', $ticket)]);
        $pdo->commit();
        jsonResponse(200, ['status' => 'checked_in']);
    }
}

jsonResponse(404, ['error' => 'not_found']);

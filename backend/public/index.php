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
        $audit = $pdo->prepare("INSERT INTO audit_logs (action, application_id, detail_json) VALUES ('application_status_changed', :id, :detail)");
        $audit->execute(['id' => $id, 'detail' => json_encode(['from' => $previous, 'to' => $status])]);
        $pdo->commit();
        jsonResponse(200, ['id' => $id, 'status' => $status]);
    }
}

jsonResponse(404, ['error' => 'not_found']);

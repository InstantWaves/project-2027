<?php
declare(strict_types=1);

function jsonResponse(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function readJsonBody(): array
{
    $data = json_decode((string) file_get_contents('php://input'), true);
    return is_array($data) ? $data : [];
}

function database(): PDO
{
    static $pdo;
    if ($pdo instanceof PDO) return $pdo;
    $host = getenv('DB_HOST') ?: '127.0.0.1';
    $port = getenv('DB_PORT') ?: '3306';
    $name = getenv('DB_NAME') ?: '';
    $user = getenv('DB_USER') ?: '';
    $password = getenv('DB_PASSWORD') ?: '';
    if ($name === '' || $user === '') jsonResponse(503, ['error' => 'service_unavailable']);
    try {
        $pdo = new PDO("mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4", $user, $password, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    } catch (Throwable $error) {
        error_log('Database connection failed.');
        jsonResponse(503, ['error' => 'service_unavailable']);
    }
    return $pdo;
}

function requireAdmin(): void
{
    $secret = getenv('ADMIN_API_TOKEN') ?: '';
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($secret === '' || !str_starts_with($header, 'Bearer ') || !hash_equals($secret, substr($header, 7))) {
        jsonResponse(401, ['error' => 'unauthorized']);
    }
}

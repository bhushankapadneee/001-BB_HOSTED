<?php
declare(strict_types=1);
require_once dirname(__DIR__, 2) . '/config/runtime.php';

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_secure' => botbruz_is_https(),
        'cookie_samesite' => 'Lax',
        'use_strict_mode' => true,
    ]);
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function clean(string $value, int $max = 2000): string {
    $value = trim(strip_tags($value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

function valid_person_name(string $value): bool {
    $length = function_exists('mb_strlen') ? mb_strlen($value) : strlen($value);
    return $length >= 2 && $length <= 60 && preg_match("/^[\p{L}\p{M} .'-]+$/u", $value) === 1;
}

function valid_phone(string $value): bool {
    if (preg_match('/^[+0-9() .-]+$/', $value) !== 1) return false;
    $digits = preg_replace('/\D+/', '', $value) ?? '';
    $length = strlen($digits);
    return $length >= 7 && $length <= 15;
}

function require_post(): void {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
}

function verify_request(): void {
    $token = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    if (!$token || !isset($_SESSION['csrf']) || !hash_equals((string)$_SESSION['csrf'], $token)) {
        respond(403, ['ok' => false, 'message' => 'Your session expired. Please try again.']);
    }
    if (!empty($_POST['website'])) respond(200, ['ok' => true]);

    $started = (int)($_POST['formStartedAt'] ?? 0);
    if ($started > 0 && (int)(microtime(true) * 1000) - $started < 1800) {
        respond(429, ['ok' => false, 'message' => 'Please wait a moment and try again.']);
    }

    $signature = hash('sha256', ($_SERVER['SCRIPT_NAME'] ?? '') . json_encode($_POST));
    $last = $_SESSION['last_submission'] ?? null;
    if (is_array($last) && ($last['signature'] ?? '') === $signature && time() - (int)($last['time'] ?? 0) < 30) {
        respond(429, ['ok' => false, 'message' => 'This form was already submitted. Please wait before trying again.']);
    }
    $_SESSION['last_submission'] = ['signature' => $signature, 'time' => time()];
}

function db_connection(): PDO {
    try {
        return botbruz_db();
    } catch (Throwable $error) {
        respond(500, ['ok' => false, 'message' => 'Database connection failed.']);
    }
}

function send_message(string $subject, string $body, ?string $replyTo = null): bool {
    $config = botbruz_app_config();
    $to = (string)($config['delivery_email'] ?? 'bhushankapadne002@gmail.com');
    $from = (string)($config['mail_from'] ?? 'no-reply@botbruz.in');
    $headers = [
        'Content-Type: text/plain; charset=UTF-8',
        'From: Botbruz Website <' . $from . '>',
    ];
    if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
    return mail($to, $subject, $body, implode("\r\n", $headers));
}

<?php
declare(strict_types=1);

function botbruz_app_config(): array {
    static $config;
    if (is_array($config)) return $config;
    $file = __DIR__ . '/app.php';
    $config = is_file($file) ? require $file : [];
    return is_array($config) ? $config : [];
}

function botbruz_database_config(): array {
    $env = [
        'host'=>getenv('BOTBRUZ_DB_HOST') ?: '', 'port'=>(int)(getenv('BOTBRUZ_DB_PORT') ?: 3306),
        'database'=>getenv('BOTBRUZ_DB_NAME') ?: '', 'username'=>getenv('BOTBRUZ_DB_USER') ?: '',
        'password'=>getenv('BOTBRUZ_DB_PASSWORD') ?: '', 'charset'=>'utf8mb4',
    ];
    if ($env['host'] && $env['database'] && $env['username']) return $env;
    $file=__DIR__.'/database.php';
    if(!is_file($file)) throw new RuntimeException('Database is not configured. Set BOTBRUZ_DB_* variables or create config/database.php.');
    $config=require $file; if(!is_array($config)) throw new RuntimeException('Database configuration is invalid.');
    foreach(['host','database','username','password'] as $key) if(!array_key_exists($key,$config)) throw new RuntimeException('Database configuration is incomplete.');
    return $config;
}

function botbruz_db(): PDO {
    static $pdo;
    if ($pdo instanceof PDO) return $pdo;
    $config = botbruz_database_config();
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $config['host'],
        (int)($config['port'] ?? 3306),
        $config['database'],
        $config['charset'] ?? 'utf8mb4'
    );
    $pdo = new PDO($dsn, $config['username'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}

function botbruz_escape(?string $value): string {
    return htmlspecialchars($value ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function botbruz_is_https(): bool {
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') return true;
    return strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';
}

function botbruz_client_ip(): string {
    return substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
}

<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
$error = ''; $done = false;
try {
    $count = (int)db()->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($count > 0) { http_response_code(403); exit('An administrator already exists. Delete or rename install.php now.'); }
} catch (Throwable $exception) {
    $error = 'Import database/schema.sql and configure the database before running this installer.';
}
if (!$error && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    verify_csrf();
    $name = trim((string)($_POST['name'] ?? ''));
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $password = (string)($_POST['password'] ?? '');
    if (strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 12) {
        $error = 'Enter a valid name, email, and a password of at least 12 characters.';
    } else {
        try {
            $stmt = db()->prepare('INSERT INTO admin_users(name,email,password_hash) VALUES(?,?,?)');
            $stmt->execute([$name,$email,password_hash($password,PASSWORD_DEFAULT)]);
            $done = true;
        } catch (Throwable $exception) { $error = 'The administrator could not be created.'; }
    }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>First admin setup · Botbruz</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/admin/admin.css"></head><body class="auth-page"><main class="auth-shell"><section class="auth-brand"><a href="/" class="auth-logo"><img src="/botbruz-logo-white.svg" alt="Botbruz"></a><div><span class="eyebrow">One-time setup</span><h1>Create the first administrator.</h1><p>Complete this once after importing the database. Then remove or rename this installer on your server.</p></div><small>Botbruz Control Center</small></section><section class="auth-card"><div class="auth-card__head"><span class="eyebrow">Setup</span><h2>Administrator account</h2></div><?php if($done):?><div class="alert alert--success">Administrator created. Delete or rename <b>admin/install.php</b>, then continue to login.</div><a class="button button--primary button--wide" href="/admin/login.php">Continue to login</a><?php else:?><?php if($error):?><div class="alert alert--error" role="alert"><?=e($error)?></div><?php endif?><form method="post" class="auth-form"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><div class="field"><label for="name">Name</label><input id="name" name="name" required maxlength="120"></div><div class="field"><label for="email">Email</label><input id="email" name="email" type="email" required maxlength="190"></div><div class="field"><label for="password">Password <small>12+ characters</small></label><input id="password" name="password" type="password" required minlength="12"></div><button class="button button--primary button--wide">Create administrator</button></form><?php endif?></section></main></body></html>

<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
if (!empty($_SESSION['admin_id'])) { header('Location: /admin/'); exit; }
$error = '';
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    verify_csrf();
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $password = (string)($_POST['password'] ?? '');
    try {
        $stmt = db()->prepare('SELECT id, name, password_hash FROM admin_users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        if ($user && password_verify($password, $user['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['admin_id'] = (int)$user['id'];
            $_SESSION['admin_name'] = (string)$user['name'];
            header('Location: /admin/');
            exit;
        }
    } catch (Throwable $exception) {
        $error = 'Admin login is not configured yet.';
    }
    if (!$error) {
        usleep(400000);
        $error = 'Invalid email or password.';
    }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#071b33"><title>Admin login · Botbruz</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/admin/admin.css"></head><body class="auth-page"><main class="auth-shell"><section class="auth-brand"><a href="/" class="auth-logo"><img src="/botbruz-logo-white.svg" alt="Botbruz"></a><div><span class="eyebrow">Secure workspace</span><h1>Manage Botbruz with clarity.</h1><p>Reviews, events, openings and website enquiries in one responsive control center.</p></div><small>Botbruz · Robotics engineered for the real world</small></section><section class="auth-card"><div class="auth-card__head"><span class="eyebrow">Administrator</span><h2>Welcome back</h2><p>Sign in with the administrator account created during setup.</p></div><?php if($error): ?><div class="alert alert--error" role="alert"><?=e($error)?></div><?php endif ?><form method="post" class="auth-form"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="username" required placeholder="admin@botbruz.in"></div><div class="field"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required minlength="10" placeholder="Your secure password"></div><button class="button button--primary button--wide">Sign in</button></form><a class="auth-back" href="/">← Back to Botbruz</a></section></main></body></html>

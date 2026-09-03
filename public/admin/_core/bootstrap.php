<?php
declare(strict_types=1);
require_once dirname(__DIR__, 2) . '/config/runtime.php';

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_secure' => botbruz_is_https(),
        'cookie_samesite' => 'Strict',
        'use_strict_mode' => true,
    ]);
}

function db(): PDO { return botbruz_db(); }
function e(?string $value): string { return botbruz_escape($value); }
function csrf_token(): string {
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return (string)$_SESSION['csrf'];
}
function verify_csrf(): void {
    $token = (string)($_POST['csrf'] ?? '');
    if (!$token || empty($_SESSION['csrf']) || !hash_equals((string)$_SESSION['csrf'], $token)) {
        http_response_code(403);
        exit('Invalid or expired request token.');
    }
}
function require_admin(): void {
    if (empty($_SESSION['admin_id'])) {
        header('Location: /admin/login.php');
        exit;
    }
}
function flash(string $type, string $message): void { $_SESSION['flash'] = [$type, $message]; }
function show_flash(): string {
    if (empty($_SESSION['flash'])) return '';
    [$type, $message] = $_SESSION['flash'];
    unset($_SESSION['flash']);
    return '<div class="alert alert--'.e((string)$type).'" role="status">'.e((string)$message).'</div>';
}
function slugify(string $value): string {
    $value = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $value) ?? '', '-'));
    return $value !== '' ? substr($value, 0, 190) : bin2hex(random_bytes(6));
}
function upload_image(string $field, string $folder): ?string {
    if (empty($_FILES[$field]['name'])) return null;
    $file = $_FILES[$field];
    $max = (int)(botbruz_app_config()['max_image_bytes'] ?? 5 * 1024 * 1024);
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > $max) throw new RuntimeException('Image must be 5 MB or smaller.');
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $types = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    if (!isset($types[$mime])) throw new RuntimeException('Only JPG, PNG, and WebP images are allowed.');
    $relative = '/uploads/' . trim($folder, '/');
    $directory = dirname(__DIR__, 2) . $relative;
    if (!is_dir($directory) && !mkdir($directory, 0755, true)) throw new RuntimeException('Upload folder could not be created.');
    $name = bin2hex(random_bytes(18)) . '.' . $types[$mime];
    if (!move_uploaded_file($file['tmp_name'], $directory . '/' . $name)) throw new RuntimeException('Image upload failed.');
    return $relative . '/' . $name;
}
function remove_upload(?string $path): void {
    if (!$path || !str_starts_with($path, '/uploads/')) return;
    $base = realpath(dirname(__DIR__, 2) . '/uploads');
    $target = realpath(dirname(__DIR__, 2) . $path);
    if ($base && $target && str_starts_with($target, $base . DIRECTORY_SEPARATOR) && is_file($target)) unlink($target);
}
function admin_nav_items(): array {
    return [
        '/admin/' => ['Dashboard', 'grid'],
        '/admin/upcoming-events.php' => ['Upcoming Events', 'calendar'],
        '/admin/successful-event-gallery.php' => ['Successful Event Gallery', 'check'],
        '/admin/job-openings.php' => ['Job Openings', 'briefcase'],
        '/admin/enquiries.php' => ['Website Enquiries', 'mail'],
        '/admin/career-applications.php' => ['Career Applications', 'users'],
        '/admin/download-resume.php' => ['Secure Resume Download', 'download'],
    ];
}
function admin_icon(string $name): string {
    $icons = [
        'grid' => '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
        'star' => '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
        'calendar' => '<path d="M6 3v3M18 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1z"/>',
        'check' => '<path d="M20 6 9 17l-5-5"/>',
        'briefcase' => '<path d="M9 6V4h6v2M4 7h16v12H4zM4 12h16"/>',
        'mail' => '<path d="M3 5h18v14H3zM3 7l9 7 9-7"/>',
        'users' => '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        'download' => '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
        'logout' => '<path d="M10 17l5-5-5-5M15 12H3M14 3h7v18h-7"/>',
    ];
    return '<svg viewBox="0 0 24 24" aria-hidden="true">'.($icons[$name] ?? $icons['grid']).'</svg>';
}
function page_start(string $title, string $subtitle = ''): void {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '/admin/', PHP_URL_PATH) ?: '/admin/';
    $name = (string)($_SESSION['admin_name'] ?? 'Administrator');
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#071b33"><title>'.e($title).' · Botbruz Admin</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/admin/admin.css"></head><body><div class="admin-shell">';
    echo '<aside class="admin-sidebar" id="admin-sidebar"><div class="admin-brand"><a href="/admin/" aria-label="Botbruz admin dashboard"><img src="/botbruz-logo-white.svg" alt="Botbruz"></a><span>Control Center</span></div><nav class="admin-nav" aria-label="Admin navigation">';
    foreach (admin_nav_items() as $href => [$label, $icon]) {
        $active = $href === '/admin/' ? $path === '/admin/' || $path === '/admin/index.php' : $path === $href;
        echo '<a href="'.e($href).'"'.($active?' class="is-active" aria-current="page"':'').'>'.admin_icon($icon).'<span>'.e($label).'</span></a>';
    }
    echo '</nav><div class="admin-sidebar__footer"><a href="/" target="_blank" rel="noreferrer">View website</a><a href="/admin/logout.php">'.admin_icon('logout').'<span>Sign out</span></a></div></aside><button class="admin-backdrop" type="button" data-sidebar-close aria-label="Close navigation"></button>';
    echo '<div class="admin-workspace"><header class="admin-topbar"><button class="admin-menu" type="button" data-sidebar-toggle aria-controls="admin-sidebar" aria-expanded="false"><span></span><span></span><span></span><b class="sr-only">Open navigation</b></button><div><p>Botbruz Admin</p><strong>'.e($name).'</strong></div></header><main class="admin-main"><div class="admin-heading"><div><span class="eyebrow">Control Center</span><h1>'.e($title).'</h1>'.($subtitle?'<p>'.e($subtitle).'</p>':'').'</div></div>'.show_flash();
}
function page_end(): void {
    echo '</main></div></div><script>(function(){const body=document.body,toggle=document.querySelector("[data-sidebar-toggle]"),close=document.querySelector("[data-sidebar-close]");function setOpen(open){body.classList.toggle("sidebar-open",open);if(toggle)toggle.setAttribute("aria-expanded",String(open));}toggle&&toggle.addEventListener("click",()=>setOpen(!body.classList.contains("sidebar-open")));close&&close.addEventListener("click",()=>setOpen(false));document.addEventListener("keydown",e=>{if(e.key==="Escape")setOpen(false)});document.querySelectorAll("[data-confirm]").forEach(el=>el.addEventListener("click",e=>{if(!confirm(el.dataset.confirm||"Are you sure?"))e.preventDefault()}));})();</script></body></html>';
}

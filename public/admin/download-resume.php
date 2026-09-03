<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
require_admin();
$id = max(0, (int)($_GET['id'] ?? 0));
if (!$id) {
    $rows = db()->query("SELECT id,full_name,email,job_title,resume_path,created_at FROM career_applications WHERE resume_path<>'' ORDER BY id DESC LIMIT 250")->fetchAll();
    page_start('Secure Resume Download', 'Authenticated access to candidate resumes.');
    if (!$rows) echo '<div class="panel empty-state"><h2>No resumes yet</h2><p>Resume files will appear here after career applications are submitted.</p></div>';
    else { echo '<div class="record-list">'; foreach ($rows as $row) echo '<article class="record-card"><div class="record-card__head"><div><span class="record-type">Resume</span><h2>'.e($row['full_name']).'</h2><p>'.e($row['job_title'] ?: $row['email']).'</p></div><time>'.e(date('d M Y', strtotime($row['created_at']))).'</time></div><div class="record-actions"><a class="button button--primary" href="/admin/download-resume.php?id='.(int)$row['id'].'">Download securely</a><a class="button button--secondary" href="/admin/career-applications.php#application-'.(int)$row['id'].'">View application</a></div></article>'; echo '</div>'; }
    page_end(); exit;
}
$stmt = db()->prepare('SELECT full_name,resume_path FROM career_applications WHERE id=? LIMIT 1');
$stmt->execute([$id]);
$row = $stmt->fetch();
if (!$row || empty($row['resume_path'])) { http_response_code(404); exit('Resume not found.'); }
$stored = basename((string)$row['resume_path']);
$base = realpath(dirname(__DIR__, 2) . '/private-uploads');
$path = $base ? realpath($base . DIRECTORY_SEPARATOR . $stored) : false;
if (!$base || !$path || !str_starts_with($path, $base . DIRECTORY_SEPARATOR) || !is_file($path)) { http_response_code(404); exit('Resume file is missing.'); }
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($path) ?: 'application/octet-stream';
$extension = strtolower(pathinfo($stored, PATHINFO_EXTENSION));
$allowedExt=['pdf','doc','docx']; $allowedMime=['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
if(!in_array($extension,$allowedExt,true)||!in_array($mime,$allowedMime,true)){http_response_code(403);exit('Resume file type is not allowed.');}
$safeName = preg_replace('/[^a-zA-Z0-9_-]+/', '-', (string)$row['full_name']) ?: 'candidate';
header('Content-Type: '.$mime);
header('Content-Length: '.filesize($path));
header('Content-Disposition: attachment; filename="'.$safeName.'-resume.'.e($extension).'"');
header('X-Content-Type-Options: nosniff');
readfile($path);
exit;

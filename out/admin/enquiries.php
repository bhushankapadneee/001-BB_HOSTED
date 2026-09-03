<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
require_admin();
$pdo = db();
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    verify_csrf();
    $id = max(0, (int)($_POST['id'] ?? 0));
    if ($id) {
        $stmt = $pdo->prepare('DELETE FROM enquiries WHERE id=?');
        $stmt->execute([$id]);
        flash('success', 'Enquiry deleted.');
    }
    header('Location: /admin/enquiries.php'); exit;
}
$rows = $pdo->query('SELECT * FROM enquiries ORDER BY id DESC LIMIT 250')->fetchAll();
page_start('Enquiries', 'Messages submitted through the public Botbruz enquiry form.');
if (!$rows) echo '<div class="panel empty-state"><h2>No enquiries yet</h2><p>New website enquiries will appear here automatically.</p></div>';
else {
    echo '<div class="record-list">';
    foreach ($rows as $row) {
        $meta = array_filter([$row['interest'] ?? '', $row['city'] ?? '', $row['company'] ?? '', $row['source_page'] ?? '']);
        echo '<article class="record-card" id="enquiry-'.(int)$row['id'].'"><div class="record-card__head"><div><span class="record-type">'.e((string)($row['submission_type'] ?? 'CONTACT')).'</span><h2>'.e(trim(($row['first_name'] ?? '').' '.($row['last_name'] ?? ''))).'</h2><p>'.e(implode(' · ', $meta)).'</p></div><time>'.e(date('d M Y · H:i', strtotime((string)$row['created_at']))).'</time></div><div class="record-grid"><div><span>Email</span><a href="mailto:'.e($row['email']).'">'.e($row['email']).'</a></div><div><span>Phone</span><a href="tel:'.e(preg_replace('/[^0-9+]/', '', (string)$row['phone'])).'">'.e($row['phone']).'</a></div></div><div class="record-message"><span>Message</span><p>'.nl2br(e($row['message'])).'</p></div><div class="record-actions"><a class="button button--secondary" href="mailto:'.e($row['email']).'">Reply by email</a><form method="post"><input type="hidden" name="csrf" value="'.e(csrf_token()).'"><input type="hidden" name="id" value="'.(int)$row['id'].'"><button class="button button--danger" data-confirm="Delete this enquiry permanently?">Delete</button></form></div></article>';
    }
    echo '</div>';
}
page_end();

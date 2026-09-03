<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
require_post();
verify_request();

$firstName = clean((string)($_POST['first_name'] ?? ''), 60);
$lastName = clean((string)($_POST['last_name'] ?? ''), 60);
$email = strtolower(clean((string)($_POST['email'] ?? ''), 180));
$phone = clean((string)($_POST['phone'] ?? ''), 40);

if (!valid_person_name($firstName) || !valid_person_name($lastName)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid first and last name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid email address.']);
}
if (!valid_phone($phone)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid phone number with 7 to 15 digits.']);
}
if (empty($_POST['consent'])) {
    respond(422, ['ok' => false, 'message' => 'Please confirm your consent before submitting.']);
}
if (!isset($_FILES['resume']) || $_FILES['resume']['error'] !== UPLOAD_ERR_OK) {
    respond(422, ['ok' => false, 'message' => 'Please attach your resume.']);
}

$file = $_FILES['resume'];
$max = (int)(botbruz_app_config()['max_resume_bytes'] ?? 5242880);
if ((int)$file['size'] > $max) respond(422, ['ok' => false, 'message' => 'Resume must be 5 MB or smaller.']);

$ext = strtolower(pathinfo((string)$file['name'], PATHINFO_EXTENSION));
$allowedExt = ['pdf', 'doc', 'docx'];
$allowedMime = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
$mime = (new finfo(FILEINFO_MIME_TYPE))->file((string)$file['tmp_name']);
if (!in_array($ext, $allowedExt, true) || !in_array($mime, $allowedMime, true)) {
    respond(422, ['ok' => false, 'message' => 'Resume must be PDF, DOC, or DOCX.']);
}

$uploadDir = dirname(__DIR__, 2) . '/private-uploads';
if (!is_dir($uploadDir) && !mkdir($uploadDir, 0750, true)) {
    respond(500, ['ok' => false, 'message' => 'Resume storage is unavailable.']);
}
$stored = bin2hex(random_bytes(20)) . '.' . $ext;
if (!move_uploaded_file((string)$file['tmp_name'], $uploadDir . '/' . $stored)) {
    respond(500, ['ok' => false, 'message' => 'Resume upload failed.']);
}

$jobId = clean((string)($_POST['jobId'] ?? ''), 40);
$jobTitle = clean((string)($_POST['jobTitle'] ?? ''), 160);
$experience = clean((string)($_POST['experience'] ?? ''), 120);
$skills = clean((string)($_POST['skills'] ?? ''), 3000);
$cover = clean((string)($_POST['coverNote'] ?? ''), 3000);
$fullName = trim($firstName . ' ' . $lastName);

try {
    $stmt = db_connection()->prepare(
        'INSERT INTO career_applications(first_name,last_name,full_name,email,phone,job_id,job_title,experience,skills,cover_note,resume_path,consent,ip_address,user_agent) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $firstName,
        $lastName,
        $fullName,
        $email,
        $phone,
        $jobId,
        $jobTitle,
        $experience,
        $skills,
        $cover,
        $stored,
        1,
        botbruz_client_ip(),
        $_SERVER['HTTP_USER_AGENT'] ?? '',
    ]);
} catch (PDOException $error) {
    @unlink($uploadDir . '/' . $stored);
    respond(500, ['ok' => false, 'message' => 'Unable to save your application. Please try again later.']);
}

$fields = [
    'First Name' => $firstName,
    'Last Name' => $lastName,
    'Email' => $email,
    'Phone' => $phone,
    'Job Applied For' => $jobTitle,
    'Experience' => $experience,
    'Skills' => $skills,
    'Message / Cover Note' => $cover,
    'Resume' => 'Available securely in Botbruz Admin',
    'Submitted at' => gmdate('Y-m-d H:i:s') . ' UTC',
];
$body = '';
foreach ($fields as $label => $value) $body .= $label . ': ' . $value . "\n\n";

if (!send_message('Career application: ' . ($jobTitle ?: 'General'), $body, $email)) {
    respond(500, ['ok' => false, 'message' => 'Application saved, but notification email failed.']);
}
respond(200, ['ok' => true]);

<?php
declare(strict_types=1);
require __DIR__ . '/_core/bootstrap.php';
require_post();
verify_request();

$firstName = clean((string)($_POST['first_name'] ?? ''), 60);
$lastName = clean((string)($_POST['last_name'] ?? ''), 60);
$email = strtolower(clean((string)($_POST['email'] ?? ''), 180));
$phone = clean((string)($_POST['phone'] ?? ''), 40);
$message = clean((string)($_POST['message'] ?? ''), 3000);

if (!valid_person_name($firstName) || !valid_person_name($lastName)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid first and last name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid email address.']);
}
if (!valid_phone($phone)) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid phone number with 7 to 15 digits.']);
}
if ($message === '') {
    respond(422, ['ok' => false, 'message' => 'Please enter a message.']);
}

$submissionType = clean((string)($_POST['submissionType'] ?? 'CONTACT'), 40);
$company = clean((string)($_POST['company'] ?? ''), 160);
$interest = clean((string)($_POST['interest'] ?? ''), 160);
$city = clean((string)($_POST['city'] ?? ''), 160);
$source = clean((string)($_POST['sourcePage'] ?? ''), 255);

try {
    $stmt = db_connection()->prepare(
        'INSERT INTO enquiries(first_name,last_name,email,phone,company,interest,city,message,source_page,submission_type,ip_address,user_agent) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $firstName,
        $lastName,
        $email,
        $phone,
        $company,
        $interest,
        $city,
        $message,
        $source,
        $submissionType,
        botbruz_client_ip(),
        $_SERVER['HTTP_USER_AGENT'] ?? '',
    ]);
} catch (PDOException $error) {
    respond(500, ['ok' => false, 'message' => 'Unable to save your enquiry. Please try again later.']);
}

$fields = [
    'First Name' => $firstName,
    'Last Name' => $lastName,
    'Email' => $email,
    'Mobile' => $phone,
    'Company / Organization' => $company,
    'Subject / Type' => $interest,
    'Location' => $city,
    'Message' => $message,
    'Page / Source' => $source ?: 'Unknown',
    'Submitted at' => gmdate('Y-m-d H:i:s') . ' UTC',
];
$body = '';
foreach ($fields as $label => $value) $body .= $label . ': ' . $value . "\n\n";

if (!send_message('Website enquiry: ' . ($interest ?: 'General'), $body, $email)) {
    respond(500, ['ok' => false, 'message' => 'Enquiry saved, but notification email failed.']);
}
respond(200, ['ok' => true]);

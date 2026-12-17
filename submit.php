<?php
header('Content-Type: application/json; charset=utf-8');
date_default_timezone_set('Asia/Kolkata');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

function field(string $key): string {
    $v = $_POST[$key] ?? '';
    return is_string($v) ? trim($v) : '';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['errors' => ['Only POST requests are allowed.']]);
}

$name = field('name');
$email = field('email');
$phone = field('phone');
$dob = field('dob');
$gender = field('gender');
$course = field('course');
$address = field('address');

$errors = [];
if (!preg_match("/^[A-Za-z][A-Za-z .'-]{1,59}$/", $name)) $errors[] = 'Enter a valid name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) $errors[] = 'Enter a valid email.';
if (!preg_match('/^[6-9]\d{9}$/', $phone)) $errors[] = 'Enter a valid 10-digit mobile number.';
$date = DateTime::createFromFormat('!Y-m-d', $dob);
if (!$date || $date->format('Y-m-d') !== $dob || $date > new DateTime('today') || $dob < '1900-01-01') {
    $errors[] = 'Enter a valid date of birth.';
}
if (!in_array($gender, ['Female', 'Male', 'Other'], true)) $errors[] = 'Select your gender.';
if (!in_array($course, ['B.E', 'BCA', 'MCA', 'M.Tech'], true)) $errors[] = 'Select a course.';
if ($address === '' || strlen($address) > 1000) $errors[] = 'Enter your address.';
if (field('agree') !== 'yes') $errors[] = 'Please tick the confirmation box.';

if ($errors) respond(422, ['errors' => $errors]);

respond(200, [
    'id'   => 'REG-' . strtoupper(bin2hex(random_bytes(3))),
    'time' => date('d M Y, h:i A'),
    'data' => [
        'Full Name'     => $name,
        'Email'         => $email,
        'Mobile'        => $phone,
        'Date of Birth' => $date->format('d M Y'),
        'Gender'        => $gender,
        'Course'        => $course,
        'Address'       => $address,
    ],
]);

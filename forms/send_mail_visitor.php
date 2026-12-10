<?php
// Visitor registration handler - IPPEX 2027
// Sends the form to the organisers by e-mail, then redirects back to the form with ?sent=1
$to      = "admin@imtof.in";            // <- change if registrations should go elsewhere
$subject = "IPPEX 2027 - New Visitor Registration";

function clean($v){ return trim(str_replace(["\r","\n","%0a","%0d"], ' ', strip_tags((string)$v))); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header("Location: ../visitor_form.html"); exit; }

$name    = clean($_POST['name']        ?? '');
$desi    = clean($_POST['designation'] ?? '');
$company = clean($_POST['company']     ?? '');
$mobile  = clean($_POST['mobile']      ?? '');
$email   = filter_var(clean($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$cats    = isset($_POST['categories']) && is_array($_POST['categories']) ? array_map('clean', $_POST['categories']) : [];
$other   = clean($_POST['other_category'] ?? '');

if ($name === '' || $desi === '' || $company === '' || !$email || !preg_match('/^\+?[0-9\s\-]{10,16}$/', $mobile)) {
    http_response_code(400);
    exit("Please go back and complete all required fields correctly.");
}

$body  = "New visitor registration - IPPEX 2027\n\n";
$body .= "Name        : $name\nDesignation : $desi\nCompany     : $company\n";
$body .= "Mobile      : $mobile\nEmail       : $email\n";
$body .= "Interested  : " . (count($cats) ? implode(", ", $cats) : "-") . "\n";
if ($other !== '') { $body .= "Other       : $other\n"; }
$body .= "\nSubmitted   : " . date('d-m-Y H:i:s') . "  IP: " . $_SERVER['REMOTE_ADDR'] . "\n";

$headers  = "From: IPPEX Website <no-reply@" . ($_SERVER['SERVER_NAME'] ?? 'localhost') . ">\r\n";
$headers .= "Reply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";

$ok = @mail($to, $subject, $body, $headers);
header("Location: ../visitor_form.html?" . ($ok ? "sent=1" : "error=1"));
exit;

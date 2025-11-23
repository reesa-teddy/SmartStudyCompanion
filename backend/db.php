<?php
// backend/db.php
// Update these credentials for your environment
$host = 'localhost';
$user = 'root';
$pass = '';
$dbname = 'smart_study';

$mysqli = new mysqli($host, $user, $pass, $dbname);
if ($mysqli->connect_errno) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed']);
    exit;
}
$mysqli->set_charset('utf8mb4');

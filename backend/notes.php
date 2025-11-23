<?php
// backend/notes.php
session_start();
require_once __DIR__ . '/db.php';
header('Content-Type: application/json');
if (!isset($_SESSION['user_id'])) { http_response_code(401); echo json_encode(['ok'=>false]); exit; }
$uid = $_SESSION['user_id'];
$action = $_POST['action'] ?? 'get';

if ($action === 'get') {
    $stmt = $mysqli->prepare("SELECT content FROM notes WHERE user_id=?");
    $stmt->bind_param('i',$uid);
    $stmt->execute();
    $res = $stmt->get_result();
    if ($row = $res->fetch_assoc()) echo json_encode(['ok'=>true,'content'=>$row['content']]);
    else echo json_encode(['ok'=>true,'content'=>'']);
    exit;
}

if ($action === 'save') {
    $content = $_POST['content'] ?? '';
    $stmt = $mysqli->prepare("INSERT INTO notes (user_id, content) VALUES (?,?) ON DUPLICATE KEY UPDATE content=VALUES(content)");
    $stmt->bind_param('is', $uid, $content);
    $stmt->execute();
    echo json_encode(['ok'=>true]);
    exit;
}

http_response_code(400); echo json_encode(['ok'=>false]);

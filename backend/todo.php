<?php
// backend/todo.php
session_start();
require_once __DIR__ . '/db.php';
header('Content-Type: application/json');
if (!isset($_SESSION['user_id'])) { http_response_code(401); echo json_encode(['ok'=>false,'msg'=>'unauth']); exit; }
$uid = $_SESSION['user_id'];
$action = $_POST['action'] ?? 'list';

if ($action === 'list') {
    $stmt = $mysqli->prepare("SELECT id, title, done, created_at FROM todos WHERE user_id=? ORDER BY created_at DESC");
    $stmt->bind_param('i', $uid);
    $stmt->execute();
    $res = $stmt->get_result();
    $rows = [];
    while ($r = $res->fetch_assoc()) $rows[] = $r;
    echo json_encode(['ok'=>true,'todos'=>$rows]);
    exit;
}

if ($action === 'add') {
    $title = trim($_POST['title'] ?? '');
    if ($title === '') { echo json_encode(['ok'=>false,'msg'=>'empty']); exit; }
    $stmt = $mysqli->prepare("INSERT INTO todos (user_id, title) VALUES (?,?)");
    $stmt->bind_param('is',$uid,$title);
    $stmt->execute();
    echo json_encode(['ok'=>true,'id'=>$mysqli->insert_id]);
    exit;
}

if ($action === 'toggle') {
    $id = intval($_POST['id'] ?? 0);
    $stmt = $mysqli->prepare("UPDATE todos SET done = 1 - done WHERE id=? AND user_id=?");
    $stmt->bind_param('ii',$id,$uid);
    $stmt->execute();
    echo json_encode(['ok'=>true]);
    exit;
}

if ($action === 'delete') {
    $id = intval($_POST['id'] ?? 0);
    $stmt = $mysqli->prepare("DELETE FROM todos WHERE id=? AND user_id=?");
    $stmt->bind_param('ii',$id,$uid);
    $stmt->execute();
    echo json_encode(['ok'=>true]);
    exit;
}

http_response_code(400); echo json_encode(['ok'=>false]);

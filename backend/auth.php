<?php
// backend/auth.php
session_start();
require_once __DIR__ . '/db.php';
header('Content-Type: application/json');
$action = $_POST['action'] ?? '';

if ($action === 'register') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
        echo json_encode(['ok'=>false,'msg'=>'Invalid input']);
        exit;
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $mysqli->prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)");
    $stmt->bind_param('sss', $name, $email, $hash);
    if ($stmt->execute()) echo json_encode(['ok'=>true]);
    else echo json_encode(['ok'=>false,'msg'=>'Email might be taken']);
    exit;
}

if ($action === 'login') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $stmt = $mysqli->prepare("SELECT id, name, password_hash FROM users WHERE email=?");
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $res = $stmt->get_result();
    if ($row = $res->fetch_assoc()) {
        if (password_verify($password, $row['password_hash'])) {
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['user_name'] = $row['name'];
            echo json_encode(['ok'=>true,'name'=>$row['name']]);
        } else echo json_encode(['ok'=>false,'msg'=>'Wrong credentials']);
    } else echo json_encode(['ok'=>false,'msg'=>'No user']);
    exit;
}

if ($action === 'logout') {
    session_unset();
    session_destroy();
    echo json_encode(['ok'=>true]);
    exit;
}

http_response_code(400);
echo json_encode(['ok'=>false,'msg'=>'Unknown action']);

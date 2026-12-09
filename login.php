<?php
session_start(); // THIS MUST BE THE VERY FIRST LINE
header('Content-Type: application/json');
require 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE mobile = ?");
    $stmt->execute([$data['mobile']]);
    $user = $stmt->fetch();

    if ($user && password_verify($data['password'], $user['password'])) {
        session_regenerate_id(true);
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['role'] = $user['role'];
        
        // Send role back to JS so it knows where to redirect
        echo json_encode(["status" => "success", "role" => $user['role']]);
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid credentials."]);
    }
}
?>
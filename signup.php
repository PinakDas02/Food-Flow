<?php
header('Content-Type: application/json');
require 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $name = trim($data['name']);
    $mobile = trim($data['mobile']);
    $password = password_hash($data['password'], PASSWORD_DEFAULT);

    try {
        $stmt = $pdo->prepare("INSERT INTO users (full_name, mobile, password) VALUES (?, ?, ?)");
        $stmt->execute([$name, $mobile, $password]);
        echo json_encode(["status" => "success", "message" => "Account created!"]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => "Mobile number already exists."]);
    }
}
?>
<?php
session_start();
require 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["status" => "error", "message" => "Please login first."]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
if (empty($data['cart'])) exit;

try {
    $pdo->beginTransaction();
    $token = rand(1000, 9999);

    // Create Order
    $stmt = $pdo->prepare("INSERT INTO orders (user_id, total_amount, token_number) VALUES (?, ?, ?)");
    $stmt->execute([$_SESSION['user_id'], $data['total'], $token]);
    $order_id = $pdo->lastInsertId();

    // Save Items
    $itemStmt = $pdo->prepare("INSERT INTO order_items (order_id, food_id, quantity, price) VALUES (?, ?, ?, ?)");
    foreach ($data['cart'] as $item) {
        // Assuming IDs are passed in the cart object
        $itemStmt->execute([$order_id, $item['id'], $item['qty'], $item['price']]);
    }

    $pdo->commit();
    echo json_encode(["status" => "success", "message" => "Order placed!", "token" => $token]);

} catch (Exception $e) {
    $pdo->rollBack();
    echo json_encode(["status" => "error", "message" => "Checkout failed."]);
}
?>
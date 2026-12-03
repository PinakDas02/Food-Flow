<?php
session_start();
require 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id']) || !isset($_POST['order_id'])) exit;

$order_id = intval($_POST['order_id']);
$stmt = $pdo->prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?");
$stmt->execute([$order_id, $_SESSION['user_id']]);
$order = $stmt->fetch();

if ($order) {
    $time_diff = time() - strtotime($order['order_date']);
    if ($time_diff <= 600 && $order['status'] == 'Pending') {
        $update = $pdo->prepare("UPDATE orders SET status = 'Cancelled' WHERE id = ?");
        $update->execute([$order_id]);
        echo json_encode(["status" => "success", "message" => "Order cancelled."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Time expired or order is already processing."]);
    }
}
?>
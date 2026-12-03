<?php
session_start();
require 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) exit;

$stmt = $pdo->prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC");
$stmt->execute([$_SESSION['user_id']]);
$orders = $stmt->fetchAll();

foreach ($orders as &$order) {
    // 10-Minute Frontend Check
    $time_diff = time() - strtotime($order['order_date']);
    $order['can_cancel'] = ($time_diff <= 600 && $order['status'] == 'Pending');
    $order['formatted_date'] = date('d M Y, h:i A', strtotime($order['order_date']));
}
echo json_encode($orders);
?>
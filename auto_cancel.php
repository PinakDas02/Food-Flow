<?php
// This script should be run every 1 minute by Windows Task Scheduler or Linux Cron
require 'db.php';

// Find orders that are 'Pending' and older than 10 minutes (600 seconds)
$stmt = $pdo->prepare("
    UPDATE orders 
    SET status = 'Cancelled' 
    WHERE status = 'Pending' 
    AND order_date < (NOW() - INTERVAL 10 MINUTE)
");
$stmt->execute();

$count = $stmt->rowCount();
echo "Auto-cancelled $count unresponsive orders.";
?>
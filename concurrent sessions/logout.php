<?php
session_start();
require_once 'config.php';

if (isset($_SESSION['username'])) {
    $session_id = session_id();
    $stmt = $pdo->prepare("DELETE FROM active_sessions WHERE session_id = ?");
    $stmt->execute([$session_id]);
}

session_destroy();
header("Location: index.php");
exit;
?>

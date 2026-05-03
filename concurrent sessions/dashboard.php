<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['username'])) {
    header("Location: index.php");
    exit;
}

$username = $_SESSION['username'];
$session_id = session_id();

$stmt = $pdo->prepare("DELETE FROM active_sessions WHERE last_active < DATE_SUB(NOW(), INTERVAL 5 MINUTE)");
$stmt->execute();
$stmt->closeCursor();

$stmt = $pdo->prepare("SELECT COUNT(*) FROM active_sessions WHERE session_id = ?");
$stmt->execute([$session_id]);
$valid_session = $stmt->fetchColumn();
$stmt->closeCursor();

if ($valid_session == 0) {
    session_destroy();
    header("Location: index.php");
    exit;
}

$stmt = $pdo->prepare("UPDATE active_sessions SET last_active = NOW() WHERE session_id = ?");
$stmt->execute([$session_id]);
$stmt->closeCursor();

$stmt = $pdo->prepare("SELECT COUNT(*) FROM active_sessions WHERE username = ?");
$stmt->execute([$username]);
$current_sessions = $stmt->fetchColumn();
$stmt->closeCursor();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>Welcome, <?= htmlspecialchars($username) ?></h1>
            <p>You are successfully logged in.</p>
            <div class="status-box">
                <p><strong>Active Sessions for your account:</strong> <?= htmlspecialchars((string)$current_sessions) ?> / 3</p>
                <p><strong>Session Timeout:</strong> 5 Minutes</p>
            </div>
            <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>
    </div>
</body>
</html>

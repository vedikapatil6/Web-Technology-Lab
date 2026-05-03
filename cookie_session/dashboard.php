<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header("Location: index.php");
    exit;
}

$name = $_SESSION['name'] ?? 'User';
$email = $_SESSION['email'] ?? '';
$saved_cookie = $_COOKIE['username'] ?? 'None';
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
            <h1>Welcome, <?= htmlspecialchars($name) ?>!</h1>
            <div class="info-box">
                <p><strong>Session Email:</strong> <?= htmlspecialchars($email) ?></p>
                <p><strong>Cookie 'username':</strong> <?= htmlspecialchars($saved_cookie) ?></p>
            </div>
            <a href="logout.php" class="btn">Logout</a>
        </div>
    </div>
</body>
</html>

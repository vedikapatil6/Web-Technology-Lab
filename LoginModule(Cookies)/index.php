<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    if (isset($_COOKIE['logged_in_user']) && isset($_COOKIE['logged_in_username'])) {
        $_SESSION['user_id'] = $_COOKIE['logged_in_user'];
        $_SESSION['username'] = $_COOKIE['logged_in_username'];
    } else {
        header("Location: login.php");
        exit();
    }
}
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
        <h1>Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?>!</h1>
        <div class="dashboard-content">
            <p>You have successfully logged in. A session has been created, and a cookie has been set to remember you for 30 days.</p>
            <a href="logout.php" class="btn btn-secondary">Logout</a>
        </div>
    </div>
</body>
</html>

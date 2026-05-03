<?php
session_start();
require_once 'config.php';

$error = '';

if (isset($_SESSION['username'])) {
    header("Location: dashboard.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');

    if ($username !== '') {
        $stmt = $pdo->prepare("DELETE FROM active_sessions WHERE last_active < DATE_SUB(NOW(), INTERVAL 5 MINUTE)");
        $stmt->execute();
        $stmt->closeCursor();

        $stmt = $pdo->prepare("SELECT COUNT(*) FROM active_sessions WHERE username = ?");
        $stmt->execute([$username]);
        $active_count = $stmt->fetchColumn();
        $stmt->closeCursor();

        if ($active_count >= 3) {
            $error = "Maximum concurrent sessions reached (3). Please wait 5 minutes or log out from another device.";
        } else {
            session_regenerate_id(true);
            $session_id = session_id();

            $stmt = $pdo->prepare("INSERT INTO active_sessions (username, session_id, last_active) VALUES (?, ?, NOW())");
            $stmt->execute([$username, $session_id]);
            $stmt->closeCursor();

            $_SESSION['username'] = $username;
            header("Location: dashboard.php");
            exit;
        }
    } else {
        $error = "Please enter a username.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Session Limit Demo</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>User Login</h1>
            <?php if ($error !== ''): ?>
                <div class="error-msg"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>
            <form method="POST" action="">
                <div class="form-group">
                    <label>Username</label>
                    <input type="text" name="username" required>
                </div>
                <button type="submit" class="btn">Login</button>
            </form>
        </div>
    </div>
</body>
</html>

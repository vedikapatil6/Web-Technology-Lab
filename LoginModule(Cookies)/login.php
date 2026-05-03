<?php
session_start();
require 'config.php';

if (isset($_SESSION['user_id']) || isset($_COOKIE['logged_in_user'])) {
    if(!isset($_SESSION['user_id']) && isset($_COOKIE['logged_in_user'])) {
        $_SESSION['user_id'] = $_COOKIE['logged_in_user'];
        $_SESSION['username'] = $_COOKIE['logged_in_username'];
    }
    header("Location: index.php");
    exit();
}

$message = '';
$msgType = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    if (!empty($username) && !empty($password)) {
        $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($row = $result->fetch_assoc()) {
            if (password_verify($password, $row['password'])) {
                $_SESSION['user_id'] = $row['id'];
                $_SESSION['username'] = $row['username'];

                setcookie('logged_in_user', $row['id'], time() + (86400 * 30), "/"); 
                setcookie('logged_in_username', $row['username'], time() + (86400 * 30), "/"); 

                header("Location: index.php");
                exit();
            } else {
                $message = "Invalid password!";
                $msgType = "error";
            }
        } else {
            $message = "User not found!";
            $msgType = "error";
        }
        $stmt->close();
    } else {
        $message = "Please fill in all fields.";
        $msgType = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Login</h1>
        
        <?php if ($message): ?>
            <div class="message <?php echo $msgType; ?>"><?php echo $message; ?></div>
        <?php endif; ?>

        <form method="POST" action="">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" required>
            </div>
            
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
            </div>
            
            <button type="submit" class="btn">Login</button>
        </form>

        <div class="links">
            <p>Don't have an account? <a href="register.php">Register here</a></p>
        </div>
    </div>
</body>
</html>

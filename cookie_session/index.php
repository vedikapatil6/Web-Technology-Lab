<?php
session_start();

$error = '';

if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    header("Location: dashboard.php");
    exit;
}

$saved_username = isset($_COOKIE['username']) ? $_COOKIE['username'] : '';
$saved_email = isset($_COOKIE['email']) ? $_COOKIE['email'] : '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = trim($_POST["name"] ?? '');
    $email = trim($_POST["email"] ?? '');
    $password = $_POST["password"] ?? '';

    if (empty($name) || empty($email) || empty($password)) {
        $error = "All fields are required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Invalid email format.";
    } else {
        setcookie("username", $name, time() + (86400 * 30), "/");
        setcookie("email", $email, time() + (86400 * 30), "/");

        $_SESSION['logged_in'] = true;
        $_SESSION['name'] = $name;
        $_SESSION['email'] = $email;

        header("Location: dashboard.php");
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login / Register - POST Method</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>User Authentication (POST)</h1>
            <?php if ($error !== ''): ?>
                <div class="error-msg"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>
            <form method="POST" action="">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value="<?= htmlspecialchars($saved_username) ?>" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value="<?= htmlspecialchars($saved_email) ?>" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" id="password" required>
                    <div style="margin-top: 8px; font-size: 0.9rem; display: flex; align-items: center;">
                        <input type="checkbox" id="showPassword" style="width: auto; margin-right: 8px; cursor: pointer;">
                        <label for="showPassword" style="margin: 0; font-weight: normal; cursor: pointer;">Show Password</label>
                    </div>
                </div>
                <button type="submit" class="btn">Login / Save</button>
            </form>
            <div class="links">
                <a href="get_demo.php">Try GET Method Demo</a>
            </div>
        </div>
    </div>
    <script>
        document.getElementById('showPassword').addEventListener('change', function() {
            var passField = document.getElementById('password');
            if (this.checked) {
                passField.type = 'text';
            } else {
                passField.type = 'password';
            }
        });
    </script>
</body>
</html>

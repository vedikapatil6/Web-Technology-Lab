<?php
$message = '';
$email_error = '';

if ($_SERVER["REQUEST_METHOD"] == "GET" && isset($_GET['submit_get'])) {
    $name = trim($_GET["name"] ?? '');
    $email = trim($_GET["email"] ?? '');

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) && !empty($email)) {
        $email_error = "Invalid email format.";
    } elseif (!empty($name) && !empty($email)) {
        $message = "GET request successful! Name: $name, Email: $email";
    } else {
        $message = "Please fill out all fields.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GET Method Demo</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>Search / Query (GET)</h1>
            
            <?php if ($email_error !== ''): ?>
                <div class="error-msg"><?= htmlspecialchars($email_error) ?></div>
            <?php elseif ($message !== ''): ?>
                <div class="success-msg"><?= htmlspecialchars($message) ?></div>
            <?php endif; ?>

            <form method="GET" action="">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" required>
                </div>
                <button type="submit" name="submit_get" class="btn btn-secondary">Submit via GET</button>
            </form>
            <div class="links">
                <a href="index.php">Back to POST Login</a>
            </div>
        </div>
    </div>
</body>
</html>

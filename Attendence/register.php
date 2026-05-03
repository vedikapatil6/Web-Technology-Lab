<?php
require 'config.php';

$message = '';
$msgType = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = trim($_POST['name']);
    $roll_no = trim($_POST['roll_no']);

    if (!empty($name) && !empty($roll_no)) {
        $stmt = $conn->prepare("INSERT INTO students (name, roll_no) VALUES (?, ?)");
        $stmt->bind_param("ss", $name, $roll_no);
        
        if ($stmt->execute()) {
            $message = "Registration successful!";
            $msgType = "success";
        } else {
            if ($conn->errno == 1062) {
                $message = "Roll number already exists!";
            } else {
                $message = "Error: " . $conn->error;
            }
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
    <title>Student Registration</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1>Register Student</h1>
        
        <?php if ($message): ?>
            <div class="message <?php echo $msgType; ?>"><?php echo $message; ?></div>
        <?php endif; ?>

        <form method="POST" action="">
            <div class="form-group">
                <label for="name">Student Name</label>
                <input type="text" id="name" name="name" required>
            </div>
            
            <div class="form-group">
                <label for="roll_no">Roll Number</label>
                <input type="text" id="roll_no" name="roll_no" required>
            </div>
            
            <button type="submit" class="btn" style="width: 100%;">Register</button>
        </form>

        <div class="nav-links">
            <a href="index.php">Back to Home</a>
        </div>
    </div>
</body>
</html>

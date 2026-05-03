<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'student') {
    header("Location: student_login.php");
    exit;
}

$success = '';
$error = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $title = $_POST['title'];
    $description = $_POST['description'];
    $student_id = $_SESSION['user_id'];

    if (!empty($title) && !empty($description)) {
        $stmt = $pdo->prepare("INSERT INTO complaints (student_id, title, description) VALUES (?, ?, ?)");
        if ($stmt->execute([$student_id, $title, $description])) {
            $success = "Complaint registered successfully.";
        } else {
            $error = "Failed to register complaint.";
        }
    } else {
        $error = "Please fill in all fields.";
    }
}

$stmt = $pdo->prepare("SELECT * FROM complaints WHERE student_id = ? ORDER BY created_at DESC");
$stmt->execute([$_SESSION['user_id']]);
$complaints = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?></h2>
            <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>

        <div class="card" style="margin-top: 0;">
            <h3 class="title" style="font-size: 1.5rem;">Register New Complaint</h3>
            <?php if ($success): ?>
                <div class="alert alert-success"><?php echo htmlspecialchars($success); ?></div>
            <?php endif; ?>
            <?php if ($error): ?>
                <div class="alert alert-error"><?php echo htmlspecialchars($error); ?></div>
            <?php endif; ?>
            
            <form method="POST" action="">
                <div class="form-group">
                    <label class="form-label" for="title">Complaint Title</label>
                    <input type="text" id="title" name="title" class="form-control" required>
                </div>
                <div class="form-group">
                    <label class="form-label" for="description">Description</label>
                    <textarea id="description" name="description" class="form-control" required></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Submit Complaint</button>
            </form>
        </div>

        <div class="card">
            <h3 class="title" style="font-size: 1.5rem;">My Complaints</h3>
            <?php if (count($complaints) > 0): ?>
                <?php foreach ($complaints as $complaint): ?>
                    <div class="complaint-item">
                        <div class="complaint-header">
                            <div class="complaint-title"><?php echo htmlspecialchars($complaint['title']); ?></div>
                            <span class="badge badge-<?php echo $complaint['status']; ?>">
                                <?php echo ucfirst($complaint['status']); ?>
                            </span>
                        </div>
                        <div class="complaint-date"><?php echo date('M d, Y H:i', strtotime($complaint['created_at'])); ?></div>
                        <p style="margin-top: 0.5rem;"><?php echo nl2br(htmlspecialchars($complaint['description'])); ?></p>
                    </div>
                <?php endforeach; ?>
            <?php else: ?>
                <p>You have not registered any complaints yet.</p>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>

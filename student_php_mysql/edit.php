<?php
require_once 'config.php';

$id = $_GET['id'] ?? '';
$error = '';

if ($id === '') {
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');

    if ($name === '' || $email === '') {
        $error = 'Name and email are required.';
    } else {
        $stmt = $pdo->prepare('SELECT COUNT(*) FROM students WHERE email = ? AND id != ?');
        $stmt->execute([$email, $id]);
        if ($stmt->fetchColumn() > 0) {
            $error = 'Email already exists for another student.';
        } else {
            $stmt = $pdo->prepare('UPDATE students SET name = ?, email = ? WHERE id = ?');
            $stmt->execute([$name, $email, $id]);
            header('Location: index.php');
            exit;
        }
    }
}

$stmt = $pdo->prepare('SELECT id, name, email FROM students WHERE id = ?');
$stmt->execute([$id]);
$student = $stmt->fetch();

if (!$student) {
    header('Location: index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Student</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Edit Student</h1>
        <div class="card">
            <?php if ($error !== ''): ?>
                <div class="msg error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>
            <form method="POST" action="edit.php?id=<?= htmlspecialchars((string)$id) ?>">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" value="<?= htmlspecialchars($student['name']) ?>" required>
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" value="<?= htmlspecialchars($student['email']) ?>" required>
                </div>
                <button type="submit" class="btn">Update Student</button>
                <a href="index.php" class="btn btn-secondary">Cancel</a>
            </form>
        </div>
    </div>
</body>
</html>

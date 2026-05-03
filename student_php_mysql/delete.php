<?php
require_once 'config.php';

$id = $_GET['id'] ?? '';

if ($id !== '') {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
    $stmt->execute([$id]);
}

header('Location: index.php');
exit;
?>

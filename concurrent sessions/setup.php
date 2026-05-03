<?php
$host = '127.0.0.1';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec("CREATE DATABASE IF NOT EXISTS q11_db");
    $pdo->exec("USE q11_db");
    $pdo->exec("CREATE TABLE IF NOT EXISTS active_sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        session_id VARCHAR(128) NOT NULL UNIQUE,
        last_active DATETIME NOT NULL
    )");
    echo "Database and table created successfully. Go to <a href='index.php'>index.php</a>";
} catch (PDOException $e) {
    die("Setup failed: " . $e->getMessage());
}
?>

<?php
$host = '127.0.0.1';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec("CREATE DATABASE IF NOT EXISTS vit_results");
    $pdo->exec("USE vit_results");
    $pdo->exec("CREATE TABLE IF NOT EXISTS results (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        course VARCHAR(100) NOT NULL,
        s1m INT, s1e INT,
        s2m INT, s2e INT,
        s3m INT, s3e INT,
        s4m INT, s4e INT
    )");
    echo "Database vit_results and table results created successfully.";
} catch (PDOException $e) {
    die("Setup failed: " . $e->getMessage());
}
?>

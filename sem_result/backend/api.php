<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once 'config.php';

$data = json_decode(file_get_contents("php://input"), true);

if ($data && isset($data['name'])) {
    $stmt = $pdo->prepare("INSERT INTO results (name, course, s1m, s1e, s2m, s2e, s3m, s3e, s4m, s4e) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    $success = $stmt->execute([
        $data['name'], $data['course'],
        $data['sub1Mse'], $data['sub1Ese'],
        $data['sub2Mse'], $data['sub2Ese'],
        $data['sub3Mse'], $data['sub3Ese'],
        $data['sub4Mse'], $data['sub4Ese']
    ]);

    echo json_encode(["success" => $success]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid data"]);
}
?>

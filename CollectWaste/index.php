<?php
require_once 'db.php';

$message = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $type = $_POST['waste_type'];
    $location = $_POST['location'];
    
    $stmt = $conn->prepare("INSERT INTO waste_requests (waste_type, location) VALUES (?, ?)");
    $stmt->bind_param("ss", $type, $location);
    
    if ($stmt->execute()) {
        $message = "Request submitted successfully. The concerned authority has been notified.";
    }
    $stmt->close();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Waste Collection</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Schedule Waste Collection</h1>
        
        <?php if($message) echo "<p class='msg'>$message</p>"; ?>
        
        <form method="POST" action="">
            <div class="form-group">
                <label for="waste_type">Waste Type</label>
                <select name="waste_type" id="waste_type" required>
                    <option value="">Select Type</option>
                    <option value="Plastic">Plastic</option>
                    <option value="Paper">Paper</option>
                    <option value="Glass">Glass</option>
                    <option value="Metal">Metal</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="location">Location / Address</label>
                <textarea name="location" id="location" rows="4" required></textarea>
            </div>
            
            <button type="submit">Submit Request</button>
        </form>
        
        <a href="admin.php" class="link">Go to Authority Dashboard</a>
    </div>
</body>
</html>

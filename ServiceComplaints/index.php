<?php
require_once 'db.php';

$message = '';
$status = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $organization = trim($_POST['organization']);
    $userName = trim($_POST['user_name']);
    $complaintDetails = trim($_POST['complaint_details']);

    if (!empty($organization) && !empty($userName) && !empty($complaintDetails)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO complaints (organization, user_name, complaint_details) VALUES (?, ?, ?)");
            $stmt->execute([$organization, $userName, $complaintDetails]);
            $message = "Complaint submitted successfully.";
            $status = "success";
        } catch (\PDOException $e) {
            $message = "Error submitting complaint. Please try again.";
            $status = "error";
        }
    } else {
        $message = "All fields are required.";
        $status = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Submit Complaint | Service Complaint System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <nav class="navbar">
        <h1>Service Complaints</h1>
        <div class="nav-links">
            <a href="index.php">Submit Complaint</a>
            <a href="view.php">View Complaints</a>
        </div>
    </nav>

    <div class="container">
        <h2>Register a New Complaint</h2>
        
        <?php if (!empty($message)): ?>
            <div class="alert <?php echo htmlspecialchars($status); ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>

        <form method="POST" action="index.php">
            <div class="form-group">
                <label for="organization">Organization Name</label>
                <select id="organization" name="organization" required>
                    <option value="" disabled selected>Select Organization</option>
                    <option value="PMC (Pune Municipal Corporation)">PMC (Pune Municipal Corporation)</option>
                    <option value="PMT (Pune Mahanagar Parivahan Mahamandal)">PMT (Pune Mahanagar Parivahan Mahamandal)</option>
                    <option value="MSEB (Maharashtra State Electricity Board)">MSEB (Maharashtra State Electricity Board)</option>
                    <option value="Educational Institution">Educational Institution</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div class="form-group">
                <label for="user_name">Your Name</label>
                <input type="text" id="user_name" name="user_name" required>
            </div>

            <div class="form-group">
                <label for="complaint_details">Complaint Details</label>
                <textarea id="complaint_details" name="complaint_details" required></textarea>
            </div>

            <button type="submit">Submit Complaint</button>
        </form>
    </div>

</body>
</html>

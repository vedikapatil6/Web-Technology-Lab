<?php
require_once 'db.php';

try {
    $stmt = $pdo->query("SELECT * FROM complaints ORDER BY submission_date DESC");
    $complaints = $stmt->fetchAll();
} catch (\PDOException $e) {
    $complaints = [];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Complaints | Service Complaint System</title>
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
        <h2>Submitted Complaints</h2>
        
        <?php if (count($complaints) > 0): ?>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Organization</th>
                        <th>User Name</th>
                        <th>Details</th>
                        <th>Date Submitted</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($complaints as $complaint): ?>
                        <tr>
                            <td>#<?php echo htmlspecialchars($complaint['id']); ?></td>
                            <td><?php echo htmlspecialchars($complaint['organization']); ?></td>
                            <td><?php echo htmlspecialchars($complaint['user_name']); ?></td>
                            <td><?php echo nl2br(htmlspecialchars($complaint['complaint_details'])); ?></td>
                            <td><?php echo htmlspecialchars(date('d M Y, H:i', strtotime($complaint['submission_date']))); ?></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php else: ?>
            <div class="empty-state">
                <h3>No complaints registered yet.</h3>
                <p>When users submit complaints, they will appear here.</p>
            </div>
        <?php endif; ?>
    </div>

</body>
</html>

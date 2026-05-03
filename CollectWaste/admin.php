<?php
require_once 'db.php';

if (isset($_GET['collect_id'])) {
    $id = $_GET['collect_id'];
    $stmt = $conn->prepare("UPDATE waste_requests SET status = 'Collected' WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $stmt->close();
    header("Location: admin.php");
    exit();
}

$result = $conn->query("SELECT * FROM waste_requests ORDER BY created_at DESC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Authority Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container admin-container">
        <h1>Authority Dashboard</h1>
        
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Waste Type</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <?php while($row = $result->fetch_assoc()): ?>
                <tr>
                    <td><?php echo htmlspecialchars($row['id']); ?></td>
                    <td><?php echo htmlspecialchars($row['waste_type']); ?></td>
                    <td><?php echo htmlspecialchars($row['location']); ?></td>
                    <td><span class="status <?php echo strtolower($row['status']); ?>"><?php echo htmlspecialchars($row['status']); ?></span></td>
                    <td>
                        <?php if($row['status'] == 'Pending'): ?>
                            <a href="admin.php?collect_id=<?php echo $row['id']; ?>" class="btn-small">Mark as Collected</a>
                        <?php else: ?>
                            Collected
                        <?php endif; ?>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
        
        <a href="index.php" class="link">Back to Home</a>
    </div>
</body>
</html>

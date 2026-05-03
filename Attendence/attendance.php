<?php
require 'config.php';

$message = '';
$msgType = '';
$today = date('Y-m-d');

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['submit_attendance'])) {
    if (!empty($_POST['attendance'])) {
        $attendanceData = $_POST['attendance'];
        $successCount = 0;
        
        $conn->begin_transaction();
        
        try {
            $stmt = $conn->prepare("INSERT INTO attendance (student_id, attendance_date, status) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE status = ?");
            
            foreach ($attendanceData as $student_id => $status) {
                $stmt->bind_param("isss", $student_id, $today, $status, $status);
                $stmt->execute();
                $successCount++;
            }
            
            $conn->commit();
            $message = "Attendance saved successfully for $successCount students.";
            $msgType = "success";
        } catch (Exception $e) {
            $conn->rollback();
            $message = "Error saving attendance: " . $e->getMessage();
            $msgType = "error";
        }
    } else {
        $message = "No attendance data submitted.";
        $msgType = "error";
    }
}

$students = $conn->query("SELECT * FROM students ORDER BY roll_no");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Take Attendance</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container" style="max-width: 800px;">
        <h1>Take Attendance - <?php echo date('d M Y'); ?></h1>
        
        <?php if ($message): ?>
            <div class="message <?php echo $msgType; ?>"><?php echo $message; ?></div>
        <?php endif; ?>

        <?php if ($students->num_rows > 0): ?>
            <form method="POST" action="">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>Name</th>
                                <th style="text-align: center;">Present / Absent</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php while ($row = $students->fetch_assoc()): ?>
                                <tr>
                                    <td><?php echo htmlspecialchars($row['roll_no']); ?></td>
                                    <td><?php echo htmlspecialchars($row['name']); ?></td>
                                    <td class="checkbox-container">
                                        <input type="hidden" name="attendance[<?php echo $row['id']; ?>]" value="Absent">
                                        <input type="checkbox" name="attendance[<?php echo $row['id']; ?>]" value="Present" checked>
                                    </td>
                                </tr>
                            <?php endwhile; ?>
                        </tbody>
                    </table>
                </div>
                
                <button type="submit" name="submit_attendance" class="btn" style="width: 100%;">Save Attendance</button>
            </form>
        <?php else: ?>
            <div class="message" style="background-color: #e9ecef; border: 1px solid #dee2e6;">
                No students registered yet.
            </div>
        <?php endif; ?>

        <div class="nav-links">
            <a href="index.php">Back to Home</a>
        </div>
    </div>
</body>
</html>

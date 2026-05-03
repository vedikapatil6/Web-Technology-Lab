<?php
session_start();
$dataFile = 'seats.json';
$totalSeats = 40;

if (!file_exists($dataFile)) {
    $seats = array_fill(1, $totalSeats, false);
    file_put_contents($dataFile, json_encode($seats));
} else {
    $seats = json_decode(file_get_contents($dataFile), true);
}

$message = '';
if (isset($_SESSION['message'])) {
    $message = $_SESSION['message'];
    unset($_SESSION['message']);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Airplane Seat Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Airplane Seat Booking</h1>
        <?php if ($message): ?>
            <div class="message"><?php echo htmlspecialchars($message); ?></div>
        <?php endif; ?>
        
        <div class="layout">
            <div class="airplane">
                <div class="fuselage">
                    <div class="seats">
                        <?php foreach ($seats as $seatNumber => $isBooked): ?>
                            <div class="seat <?php echo $isBooked ? 'booked' : 'available'; ?>">
                                <?php echo $seatNumber; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <div class="booking-form">
                <h2>Book a Seat</h2>
                <form action="book.php" method="POST">
                    <input type="number" name="seat_number" min="1" max="<?php echo $totalSeats; ?>" required placeholder="Seat Number">
                    <button type="submit">Book Seat</button>
                </form>
                
                <form action="book.php" method="POST" class="reset-form">
                    <input type="hidden" name="action" value="reset">
                    <button type="submit" class="btn-reset">Reset All Bookings</button>
                </form>
                
                <div class="legend">
                    <div class="legend-item">
                        <div class="seat available"></div>
                        <span>Available</span>
                    </div>
                    <div class="legend-item">
                        <div class="seat booked"></div>
                        <span>Booked</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>

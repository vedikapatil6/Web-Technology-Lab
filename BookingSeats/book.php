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

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action']) && $_POST['action'] === 'reset') {
        $seats = array_fill(1, $totalSeats, false);
        file_put_contents($dataFile, json_encode($seats));
        $_SESSION['message'] = 'All bookings have been reset.';
    } elseif (isset($_POST['seat_number'])) {
        $seatNumber = intval($_POST['seat_number']);
        
        if ($seatNumber >= 1 && $seatNumber <= $totalSeats) {
            if (!$seats[$seatNumber]) {
                $seats[$seatNumber] = true;
                file_put_contents($dataFile, json_encode($seats));
                $_SESSION['message'] = "Seat $seatNumber successfully booked!";
            } else {
                $_SESSION['message'] = "Seat $seatNumber is already booked.";
            }
        } else {
            $_SESSION['message'] = "Invalid seat number.";
        }
    }
}

header('Location: index.php');
exit();
?>

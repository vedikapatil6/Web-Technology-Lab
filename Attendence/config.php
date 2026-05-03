<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$dbname = 'attendance_sys';

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed");
}
?>

<?php
session_start();
session_unset();
session_destroy();

setcookie('logged_in_user', '', time() - 3600, "/");
setcookie('logged_in_username', '', time() - 3600, "/");

header("Location: login.php");
exit();
?>

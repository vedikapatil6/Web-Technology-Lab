# Detailed Code Explanation — Q4

This document explains the core logic and PHP implementations for handling forms, sessions, and cookies.

## 1. POST Form Processing & Email Validation
In `index.php`, the form employs the `POST` method because it handles sensitive password data. When submitted, the PHP script extracts the values using the `$_POST` superglobal array. 
The email is validated using `filter_var($email, FILTER_VALIDATE_EMAIL)`. If the user inputs an invalid email like "test@", an error message is populated and the login is halted.

## 2. GET Form Processing
In `get_demo.php`, the form employs the `GET` method. The data is extracted from the `$_GET` superglobal. Unlike `POST`, this method exposes the submitted data in the URL (e.g., `?name=John&email=john@example.com`). This is demonstrated as an alternative for safe data querying, such as search functionality.

## 3. Cookie Management
When a user logs in via `index.php`, the script issues `setcookie("username", $name, time() + (86400 * 30), "/")`. This instructs the browser to store the user's name for 30 days. When the user returns to the login page later, the script checks `$_COOKIE['username']` and automatically populates the "Name" input field.

## 4. Session-Based Authentication
Upon successful validation, the script initializes a secure session using `session_start()`. It sets `$_SESSION['logged_in'] = true` and stores the user's credentials. 
The `dashboard.php` script checks this exact session variable; if it doesn't exist, it uses `header("Location: index.php")` to forcefully redirect unauthorized users. The `logout.php` script executes `session_destroy()` to terminate the session.

## 5. UI Design
The UI implements a clean light theme using three distinct colors: `#f8fafc` (Background), `#ffffff` (Cards), and `#0284c7` (Accent Blue). There are no comments present in any of the code files.

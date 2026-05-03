# Detailed Code Explanation — Q11

This document explains the logic used to enforce concurrent session limits and timeouts.

## 1. Database Tracking (`active_sessions` table)
Instead of relying solely on PHP's default file-based session garbage collection, we actively track sessions in a MySQL table (`active_sessions`). 
This table stores the `username`, the unique PHP `session_id()`, and a `last_active` DATETIME timestamp.

## 2. Login Flow & Verification (`index.php`)
When a user attempts to log in:
- **Cleanup**: The script executes a `DELETE` query to instantly clear any rows where `last_active` is older than 5 minutes (`DATE_SUB(NOW(), INTERVAL 5 MINUTE)`). This effectively enforces the 5-minute timeout globally.
- **Counting**: It runs a `SELECT COUNT(*)` query to check how many active sessions this specific username currently has in the database.
- **Enforcement**: If the count is 3 or more, the login is blocked, and an error message is displayed.
- **Creation**: If the count is under 3, `session_regenerate_id(true)` is called for security, and the new `session_id()` is inserted into the database alongside `NOW()` as the timestamp.

## 3. Session Maintenance (`dashboard.php`)
Every time the user loads or interacts with a protected page (like the dashboard):
- **Verification**: The system queries the database to ensure the user's `session_id()` still exists. If it doesn't (because it was deleted by the 5-minute cleanup), the script immediately destroys the PHP session and forces a logout.
- **Activity Update**: If the session is valid, the script executes an `UPDATE` query to set `last_active = NOW()`. This resets the 5-minute timer, effectively keeping the session alive as long as the user is active.

## 4. Logout (`logout.php`)
When the user clicks logout, the specific `session_id()` is deleted from the `active_sessions` database table, instantly freeing up one concurrent slot for that username. Finally, `session_destroy()` is called.

## 5. UI Design (`style.css`)
The interface strictly adheres to the constraints:
- It uses a light theme.
- It utilizes 3 core colors: Background (`#f8fafc`), White Cards (`#ffffff`), and a Sky Blue accent (`#0284c7`).
- There are no comments inside the PHP or CSS files.

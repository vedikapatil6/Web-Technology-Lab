# Code Explanation

This document explains the technical architecture and logic of the Complaint Registration System.
As per requirements, no comments exist within the actual source code files.

## Architecture

The system follows a simple procedural PHP approach with PDO (PHP Data Objects) for database interaction. It is divided into two main modules: Student and Admin. State is managed using PHP Sessions.

## Database Design (`db.sql`)

The database `college_complaints` consists of two tables:
1. `users`: Stores login credentials and roles. The `role` column uses an ENUM ('student', 'admin') to differentiate access levels.
2. `complaints`: Stores the actual complaints. It includes a foreign key `student_id` linking back to the `users` table. It uses an ENUM `status` ('pending', 'resolved') to track the state of a complaint.

## Database Connection (`config.php`)

This file initializes a PDO connection to the MySQL database. We use PDO because it supports prepared statements, which prevent SQL injection vulnerabilities. The `$pdo` object is configured to throw exceptions upon encountering errors.

## Authentication Logic

Authentication is handled in `student_login.php` and `admin_login.php`.
- The user submits their username and password.
- A prepared statement queries the `users` table for a matching username AND the specific role ('student' or 'admin').
- If a record is found and the password matches (plain text used here for simplicity as per standard lab requirements, though hashing is recommended in production), the user's ID, username, and role are saved into the `$_SESSION` superglobal.
- The user is then redirected to their respective dashboard.

## Student Dashboard (`student_dashboard.php`)

This page serves two purposes: submitting new complaints and viewing existing ones.
- **Session Check**: It first checks if a session exists and if the user is a 'student'. If not, they are redirected to login.
- **Form Submission**: If a POST request is detected, the script validates the title and description. It then uses an `INSERT` prepared statement to add the new complaint to the database, mapping it to the logged-in student's ID.
- **Data Retrieval**: After handling any submissions, a `SELECT` prepared statement fetches all complaints associated with the student's ID, ordering them by the most recent first.

## Admin Dashboard (`admin_dashboard.php`)

This page allows administrators to manage complaints.
- **Session Check**: Checks for a valid session and ensures the user has the 'admin' role.
- **Status Update**: If the admin clicks "Mark Resolved", a POST request is sent with the complaint ID. An `UPDATE` statement changes the status of that specific complaint to 'resolved'.
- **Data Retrieval**: A `SELECT` statement with a `JOIN` operation is used. It joins the `complaints` table with the `users` table to retrieve both the complaint details and the username of the student who submitted it.

## Styling (`style.css`)

The CSS uses a modern reset and sets up a clean, light-themed user interface.
- It utilizes flexbox for centering and layout management.
- A limited color palette is used: A light gray-blue background (`#f0f4f8`), white cards (`#ffffff`), and a primary blue accent (`#2563eb`).
- Buttons, form controls, and tables are styled with rounded corners and subtle shadows to provide a "mid" (modern/clean) aesthetic.

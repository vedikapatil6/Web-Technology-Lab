# Code Explanation: Service Complaint System

This document outlines the architecture and logical flow of the Service Complaint Management System. Note that the actual source code files do not contain comments as per the project requirements.

## Architecture Overview

The system uses a standard client-server architecture with:
1. **Frontend**: HTML5 and CSS3 (Vanilla).
2. **Backend**: PHP 8+ (Procedural script handling).
3. **Database**: MySQL via PDO (PHP Data Objects).

The flow is divided into three main operational parts: Database Connection, Form Handling, and Data Display.

## 1. Database Connection (`db.php`)

This file is responsible for establishing a secure connection to the MySQL database. 
- It uses PDO rather than `mysqli` because PDO provides a consistent interface for various databases and allows for secure parameterized queries.
- Variables `$host`, `$db`, `$user`, `$pass`, and `$charset` hold the connection parameters.
- `$dsn` (Data Source Name) is constructed using these variables.
- The connection is wrapped in a `try...catch` block. If the connection fails, it throws a `PDOException` stopping further execution, preventing sensitive errors from leaking to the UI.
- PDO attributes are configured to throw exceptions on errors and fetch data as associative arrays by default.

## 2. Complaint Submission (`index.php`)

The `index.php` serves a dual purpose: it displays the HTML form and processes the form submission (POST request).

### Form Processing Logic:
- At the top of the file, `require_once 'db.php'` ensures the database connection is available.
- `$_SERVER["REQUEST_METHOD"] == "POST"` checks if the form was submitted.
- Input data (`organization`, `user_name`, `complaint_details`) is sanitized using `trim()` to remove extraneous whitespace.
- An `if (!empty(...))` check ensures no empty data is processed.
- A prepared statement is used for insertion: `$pdo->prepare("INSERT INTO complaints...")`. 
- The `execute([...])` method binds the user input securely, neutralizing the risk of SQL injection attacks.
- A success or error message is generated based on the outcome of the `execute()` call, which is then dynamically rendered in the HTML view using simple PHP `if` conditions.

## 3. Data Display (`view.php`)

This file retrieves and displays the submitted complaints.

### Data Retrieval Logic:
- Like the index file, it requires `db.php`.
- It executes a simple `SELECT * FROM complaints ORDER BY submission_date DESC` query. 
- The `DESC` ordering ensures the most recent complaints appear at the top of the table.
- The results are fetched into the `$complaints` array using `fetchAll()`.

### Presentation Logic:
- The script checks if `$complaints` has records (`count($complaints) > 0`).
- If records exist, a standard HTML `<table>` is generated.
- A `foreach` loop iterates over the array, rendering table rows `<tr>` for each complaint.
- `htmlspecialchars()` is heavily used when outputting data. This is a critical security measure to prevent Cross-Site Scripting (XSS) attacks by converting special characters to HTML entities before they are rendered in the browser.
- `nl2br()` is used on the complaint details to convert line breaks typed in the textarea into HTML `<br>` tags, preserving the formatting.
- If no records are found, a stylized "empty state" message is shown instead of a broken table.

## 4. Styling (`style.css`)

The styling relies on simple, robust CSS:
- A CSS Reset (`* { margin: 0; padding: 0; box-sizing: border-box; }`) ensures cross-browser consistency.
- A custom color palette revolves around a dark primary color (`#2c3e50`) and a light background (`#f4f7f6`).
- Flexbox is used in the `.navbar` to align the logo and links efficiently.
- Form inputs and textareas use a standard width (100%), border-radius, and a slight transition effect on focus to improve user interaction.
- Status messages use dynamic classes (`.alert.success`, `.alert.error`) for immediate visual feedback.

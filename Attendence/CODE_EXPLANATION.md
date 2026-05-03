# Code Explanation

This document provides a detailed explanation of the PHP and MySQL code used in the Attendance System. The actual source code files do not contain comments, as per the requirements.

## 1. `db.sql` (Database Schema)
- Creates the `attendance_sys` database if it doesn't exist.
- **`students` table**: Stores `id` (auto-increment primary key), `name` (string), and `roll_no` (string, must be unique to prevent duplicates).
- **`attendance` table**: Stores `id` (primary key), `student_id` (foreign key linking to `students`), `attendance_date` (the date of the attendance), and `status` (an ENUM restricting the value to either 'Present' or 'Absent').

## 2. `config.php` (Database Connection)
- Initializes variables for database connection: `$host` (localhost), `$user` (root), `$pass` (empty by default), and `$dbname` (`attendance_sys`).
- Creates a new `mysqli` object to establish the connection.
- Uses `if ($conn->connect_error)` to check if the connection failed, terminating the script with `die()` if there is an error.

## 3. `index.php` (Landing Page)
- A standard HTML5 structure that links to `style.css` for styling and imports the 'Inter' font from Google Fonts.
- Contains a central container (`<div class="container">`) with a title and a menu block.
- The menu block contains two anchor tags styled as buttons (`class="btn"`), leading to `register.php` and `attendance.php`.

## 4. `register.php` (Student Registration)
- Includes `config.php` using `require` to ensure the database connection is available.
- Initializes `$message` and `$msgType` variables to handle success or error feedback for the user.
- Checks if the form was submitted using `if ($_SERVER['REQUEST_METHOD'] == 'POST')`.
- Sanitizes user input using `trim()` for both `name` and `roll_no`.
- Validates that fields are not empty.
- Prepares an SQL statement (`INSERT INTO students`) using `$conn->prepare()` to prevent SQL injection.
- Binds parameters using `$stmt->bind_param("ss", $name, $roll_no)` where `"ss"` means both parameters are strings.
- Executes the query. If successful, sets a success message. If not, it checks `if ($conn->errno == 1062)` to see if the error is due to a duplicate entry (Duplicate Roll Number) and sets an appropriate error message.
- Closes the statement.
- The HTML section displays the `$message` conditionally, and provides a form that POSTs to the same page.

## 5. `attendance.php` (Teacher Attendance)
- Requires `config.php` to access the database.
- Initializes feedback variables and gets the current date using `$today = date('Y-m-d')`.
- Checks if the form was submitted and if the `submit_attendance` button was clicked.
- Checks if the `attendance` array exists in the `$_POST` data.
- Starts a database transaction (`$conn->begin_transaction()`) to ensure that all attendance records are saved completely, or rolled back if an error occurs. This prevents partial saves.
- Prepares an `INSERT INTO ... ON DUPLICATE KEY UPDATE` query. This is a very efficient way to handle attendance: if a record for that student on that date already exists, it updates the status; otherwise, it inserts a new record.
- Loops through the submitted `$attendanceData` array (where keys are `student_id` and values are `status`).
- Binds parameters and executes the statement for each student.
- Commits the transaction using `$conn->commit()` upon successful loop completion, and catches any exceptions to roll back (`$conn->rollback()`) if a failure occurs.
- Fetches all students from the database using `$conn->query("SELECT * FROM students ORDER BY roll_no")` to populate the HTML table.
- In the HTML section:
  - If students exist (`$students->num_rows > 0`), it renders a form and a table.
  - The `while` loop iterates over the fetched students and creates a table row for each.
  - Contains a clever checkbox trick for form submission:
    ```html
    <input type="hidden" name="attendance[student_id]" value="Absent">
    <input type="checkbox" name="attendance[student_id]" value="Present" checked>
    ```
    If the checkbox is left checked, "Present" is sent. If the checkbox is unchecked, the hidden input's "Absent" value is sent instead. This ensures every student gets a status submitted.

## 6. `style.css` (UI and Theming)
- Resets default margins/padding and applies a universal `box-sizing: border-box`.
- Uses a flexbox layout on the `body` to center the application both vertically and horizontally.
- Defines a light gray background (`#f4f7f6`) for the body and a white background (`#ffffff`) for the main `.container`, creating a card-like effect with a soft shadow (`box-shadow`).
- Applies a primary blue color (`#3498db`) for buttons, with hover states (`#2980b9`).
- Styles form inputs with a consistent border, padding, and focus states (blue outline).
- Creates a clean table layout for the attendance list with a light header background (`#f8f9fa`) and subtle row hover effects (`#f1f4f6`).
- Defines `.success` and `.error` classes for contextual message styling (green for success, red for errors).

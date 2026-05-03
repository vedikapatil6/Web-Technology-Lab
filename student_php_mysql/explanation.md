# Detailed Code Explanation — Q5

This document explains the underlying mechanics of the Student Manager CRUD operations implemented in PHP and MySQL using PDO.

## 1. Database Configuration (`config.php`)
This file establishes the connection to the MySQL server using PHP Data Objects (PDO). 
- It sets the hostname to `127.0.0.1` and database to `student_db`.
- Error handling is configured to `PDO::ERRMODE_EXCEPTION`, which instructs PDO to throw exceptions whenever a database error occurs, making debugging easier and code more robust.
- Emulated prepares are disabled (`PDO::ATTR_EMULATE_PREPARES => false`) to ensure strict typing from the database engine and prevent SQL injection.

## 2. Setup Script (`setup.php`)
This helper script streamlines the environment preparation. 
- It connects to MySQL without specifying a database initially.
- It executes a `CREATE DATABASE IF NOT EXISTS student_db` query.
- It switches to the newly created database using `USE student_db`.
- It executes a `CREATE TABLE IF NOT EXISTS students` query to create the table structure with `id` (Auto Increment Primary Key), `name`, and `email` (Unique).

## 3. Create and Read Operations (`index.php`)
This file serves as the main dashboard containing a form to add a new student and a table to view existing students.

### Inserting Records (Create)
- Upon receiving a `POST` request, it sanitizes the `name` and `email` inputs.
- It validates that inputs are not empty.
- It prepares a `SELECT COUNT(*)` query to verify if the email already exists to prevent duplicate entries.
- If the email is unique, it prepares an `INSERT INTO students (name, email) VALUES (?, ?)` query. The values are bound safely to prevent SQL injection.

### Displaying Records (Read)
- It executes a `SELECT id, name, email FROM students ORDER BY id DESC` query.
- It uses `$stmt->fetchAll()` to retrieve all rows into an associative array.
- The HTML table iterates over these records using a `foreach` loop and safely prints them using `htmlspecialchars()` to prevent XSS (Cross-Site Scripting).

## 4. Update Operation (`edit.php`)
This file is responsible for modifying an existing student record.
- It reads the `id` from the URL parameters (`$_GET['id']`).
- It fetches the current data for that specific `id` using a `SELECT` query and pre-fills the HTML form.
- Upon form submission (`POST`), it validates the inputs and ensures the newly provided email doesn't conflict with another student's email using `SELECT COUNT(*) FROM students WHERE email = ? AND id != ?`.
- It executes an `UPDATE students SET name = ?, email = ? WHERE id = ?` query.
- Upon success, it redirects back to `index.php`.

## 5. Delete Operation (`delete.php`)
This file handles the deletion of a student record.
- It retrieves the `id` from the query string.
- It immediately prepares and executes a `DELETE FROM students WHERE id = ?` query.
- After the operation completes, it redirects the user back to the main `index.php` page. 
- The delete action in `index.php` is protected by a JavaScript confirmation dialog (`onclick="return confirm(...)"`) to prevent accidental clicks.

## 6. Styling (`style.css`)
The UI is styled with a very clean, simple light theme using exactly three primary colors:
- `#f4f6f8` for the body background.
- `#ffffff` for the content cards.
- `#0284c7` (a vibrant shade of blue) for primary text accents, headings, and buttons.

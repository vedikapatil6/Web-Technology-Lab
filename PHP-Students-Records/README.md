# PHP Student Records CRUD

A simple, responsive web application built with PHP and MySQL to manage student records. This project specifically focuses on displaying, editing, and deleting student records from a database.

## Features

*   **Responsive UI:** Clean, modern, and fully responsive design using custom CSS.
*   **List Records:** View all student records in a formatted table.
*   **Edit Records:** Update student details (Name, Email, Course).
*   **Delete Records:** Remove student records with a confirmation prompt.
*   **Feedback Messages:** Success and error messages displayed using alerts.

## Requirements

*   PHP 7.4 or higher
*   MySQL Database Server (e.g., XAMPP, WAMP, MAMP)

## Setup Instructions

1.  **Start your Web Server and Database:**
    *   Open XAMPP/WAMP and start the **Apache** and **MySQL** modules.

2.  **Database Configuration:**
    *   Open phpMyAdmin (usually `http://localhost/phpmyadmin`).
    *   Create a new database named `school_db`.
    *   Alternatively, you can import the provided `database.sql` file or copy its contents into the SQL query tab to automatically create the database, the `students` table, and insert some dummy data.

3.  **Project Placement:**
    *   Place all project files inside your server's root directory:
        *   XAMPP: `htdocs/`
        *   WAMP: `www/`
    *   Example path: `C:\xampp\htdocs\php-crud\`

4.  **Database Connection (Optional):**
    *   If your MySQL username is NOT `root` or if you have a password, update the `db.php` file:
        ```php
        $host = "localhost";
        $username = "your_username";
        $password = "your_password";
        $database = "school_db";
        ```

5.  **Run the Application:**
    *   Open your web browser and navigate to the project directory: `http://localhost/php-crud/` (adjust the URL based on your folder name).

## Project Structure

*   `db.php`: Handles the database connection using MySQLi.
*   `index.php`: The main page displaying the table of students with Edit/Delete buttons.
*   `edit.php`: The form page to update an existing student's record.
*   `delete.php`: The background script that handles deleting a record from the database.
*   `style.css`: Contains all the styling for the application.
*   `database.sql`: SQL script to initialize the database and table.
*   `Code_Explanation.md`: Detailed documentation explaining the PHP logic.

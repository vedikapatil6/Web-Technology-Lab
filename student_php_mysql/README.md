# Q5 - Student Manager (PHP + MySQL CRUD)

This project demonstrates a complete CRUD (Create, Read, Update, Delete) operation using PHP and MySQL via PDO.

## Features
- **Database Connection**: Uses PDO for secure and robust database connection.
- **Create**: Add new students (Name, Email) to the database.
- **Read**: Display all registered students in a tabular format.
- **Update**: Edit existing student details.
- **Delete**: Remove a student from the database.
- **Setup Script**: A quick `setup.php` script is included to automatically create the database and table so you don't have to write manual SQL queries.

## Requirements
- PHP 8.0 or higher.
- MySQL server (like XAMPP, WAMP, or standalone).

## How to run this project

### 1. Start your Database Server
Open your local development environment (e.g., XAMPP Control Panel) and start the **MySQL** module and the **Apache** module.

### 2. Run the Setup Script
Instead of manually opening phpMyAdmin, you can just use the provided script:
1. Place the `q5` folder in your `htdocs` directory (for XAMPP).
2. Open your web browser and go to the setup file:
   - `http://localhost/q5/setup.php` (adjust the URL if your folder is named differently)
3. You will see a message saying the database and table were created successfully.

### 3. Open the Application
Navigate to the `index.php` file in your browser:
- `http://localhost/q5/index.php`

You can now freely add, edit, and delete student records!

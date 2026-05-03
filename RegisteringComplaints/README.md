# College Complaint Registration System

A simple web application for college students to register complaints, built using PHP and MySQL.

## Features

- **Student Portal**: Students can log in to register new complaints and view the status of their existing complaints.
- **Admin Portal**: Administrators can log in to view all complaints across the college and mark them as resolved.
- **Modern UI**: Clean, light-themed interface with a simple color palette.

## Prerequisites

- XAMPP, WAMP, or any web server with PHP (7.4+) and MySQL.

## How to Run This Project

1. **Start your server**
   Open XAMPP Control Panel (or equivalent) and start the **Apache** and **MySQL** modules.

2. **Setup the Database**
   - Open PHPMyAdmin (usually `http://localhost/phpmyadmin`).
   - You don't need to manually create the database; the SQL script does it for you.
   - Go to the **Import** tab and upload the `db.sql` file provided in this folder, OR simply copy the contents of `db.sql` and run it in the SQL tab.
   - This script will create the `college_complaints` database, tables, and insert sample data.

3. **Deploy the Code**
   - Copy the entire `RegisteringComplaints` folder into your web server's root directory:
     - For XAMPP: `C:\xampp\htdocs\`
     - For WAMP: `C:\wamp\www\`

4. **Access the Application**
   - Open your web browser and go to `http://localhost/RegisteringComplaints/`

## Login Credentials

**Admin**
- Username: `admin`
- Password: `admin123`

**Student**
- Username: `student1`
- Password: `student123`

## Directory Structure

- `index.php`: Landing page
- `student_login.php` & `student_dashboard.php`: Student logic
- `admin_login.php` & `admin_dashboard.php`: Admin logic
- `config.php`: Database connection
- `style.css`: UI Styling
- `logout.php`: Session termination

# Attendance System

A simple, light-themed web-based Attendance System built using PHP and MySQL. 

## Features
- **Student Registration**: Students can register themselves by providing their Name and Roll Number.
- **Take Attendance**: Teachers can take attendance online. All registered students are listed with checkboxes, defaulting to "Present". Unchecking a box marks the student as "Absent".
- **Clean UI**: Uses a minimal, light theme with 2-3 colors for a clean and mid-level user interface.

## Prerequisites
- A local web server environment like [XAMPP](https://www.apachefriends.org/index.html), [WAMP](https://www.wampserver.com/en/), or [MAMP](https://www.mamp.info/en/).
- PHP 7.x or higher.
- MySQL database.

## How to Run This Project

1. **Install and Start Local Server**
   - Install XAMPP (or your preferred server environment).
   - Start the **Apache** and **MySQL** modules from the XAMPP Control Panel.

2. **Clone / Place the Project**
   - Copy the entire `Attendence` folder into your local server's root directory:
     - For XAMPP: `C:\xampp\htdocs\`
     - For WAMP: `C:\wamp\www\`
   - You should end up with a path like `C:\xampp\htdocs\Attendence`.

3. **Database Setup**
   - Open your web browser and go to `http://localhost/phpmyadmin/`.
   - Create a new database named `attendance_sys`.
   - Import the `db.sql` file provided in the project folder, OR execute the SQL commands found in `db.sql` directly into the SQL tab of `phpmyadmin` to create the `students` and `attendance` tables.

4. **Configure Database Connection**
   - Open `config.php` in the project folder.
   - If your local MySQL setup has a password for the `root` user, update the `$pass` variable. (By default in XAMPP, the password is empty).

5. **Run the Application**
   - Open your web browser and navigate to: `http://localhost/Attendence/`
   - You will see the main dashboard with options to "Student Registration" and "Take Attendance".

## Usage
- Click **Student Registration** to add students to the database. Provide a valid name and unique roll number.
- Click **Take Attendance** to see a list of all registered students. Check the box for present students (checked by default), and uncheck for absent students. Click "Save Attendance" to record the data for today.

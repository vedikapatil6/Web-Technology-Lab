# Login Module (Cookies & Sessions)

A simple, light-themed PHP login system that utilizes MySQL for the database, PHP Sessions for active state management, and Cookies for tracking users across visits ("Remember Me" functionality).

## Features
- **User Registration**: Register a new user. Passwords are securely hashed before storing.
- **User Login**: Login using a username and password. On successful login, a session is created and a tracking cookie is set.
- **Dashboard (`index.php`)**: A protected page that can only be accessed if a valid session or cookie exists.
- **Logout**: Safely destroys the active session and clears the tracking cookies.
- **Clean UI**: A light theme utilizing minimal colors (white, light gray, and orange accent) for an elegant mid-level user interface.

## Prerequisites
- A local web server environment (e.g., [XAMPP](https://www.apachefriends.org/index.html), WAMP, MAMP).
- PHP 7.x or higher.
- MySQL database.

## How to Run This Project

1. **Start the Local Server**
   - Start **Apache** and **MySQL** modules from your server control panel (e.g., XAMPP Control Panel).

2. **Deploy the Project**
   - Place the `LoginModule(Cookies)` folder inside your server's root directory:
     - For XAMPP: `C:\xampp\htdocs\`
     - For WAMP: `C:\wamp\www\`
   - You should end up with a structure like `C:\xampp\htdocs\LoginModule(Cookies)\`.

3. **Database Setup**
   - Open your web browser and go to `http://localhost/phpmyadmin/`.
   - Create a new database named `login_system`.
   - Import the `db.sql` file provided in the folder, OR execute its contents in the SQL tab to create the `users` table.

4. **Database Configuration**
   - Open `config.php`.
   - The default configuration uses the root user with no password (`$pass = '';`). Update this if your local MySQL requires a password.

5. **Run the Application**
   - Open your browser and navigate to: `http://localhost/LoginModule(Cookies)/login.php`
   - You will see the login page. From there, you can navigate to the registration page.

## Usage
- **Register**: Click "Register here" on the login page, create a username and password.
- **Login**: Use the newly created credentials to log in. You will be redirected to the Dashboard.
- **Test Cookies**: Close your browser completely, then reopen it and go straight to `http://localhost/LoginModule(Cookies)/index.php`. You should still be logged in because the cookie remembers you.
- **Logout**: Click the Logout button on the dashboard. This will remove the session and the cookie.

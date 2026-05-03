# Code Explanation: Login Module

This document details the functionality of the PHP code used in the Login Module. As per requirements, the actual PHP files contain no comments.

## 1. Database Schema (`db.sql`)
- Creates a database `login_system`.
- Creates a `users` table with `id` (Primary Key), `username` (VARCHAR, Unique to prevent duplicates), and `password` (VARCHAR, stores the hashed password).

## 2. Configuration (`config.php`)
- Establishes a connection to the MySQL database using PHP's `mysqli` object.
- Parameters: `localhost`, `root` user, empty password, database `login_system`.
- Uses `die("Connection failed")` if the connection fails.

## 3. Registration (`register.php`)
- `session_start()`: Starts a session.
- Requires `config.php` to access the database.
- Checks if the user is already logged in (via `$_SESSION['user_id']` or `$_COOKIE['logged_in_user']`). If they are, it redirects them to `index.php`.
- **Form Submission**:
  - Takes `username` and `password` via POST.
  - Sanitizes input using `trim()`.
  - Checks if fields are empty.
  - Generates a secure hash of the password using `password_hash($password, PASSWORD_DEFAULT)`. This is a critical security measure to prevent plain-text passwords in the database.
  - Uses a prepared statement (`INSERT INTO users`) to safely insert the username and hashed password into the database.
  - Error code `1062` is explicitly checked to gracefully handle duplicate username errors.

## 4. Login (`login.php`)
- `session_start()`: Starts a session.
- **Auto-Login Check**: If a session exists, it redirects to `index.php`. If a cookie exists but no session is active (e.g., user restarted the browser), it rebuilds the session variables using the cookie values and then redirects to `index.php`.
- **Form Submission**:
  - Takes `username` and `password`.
  - Queries the database for the user using a prepared statement (`SELECT id, username, password FROM users WHERE username = ?`).
  - Fetches the result. If a row is found, it uses `password_verify($password, $row['password'])` to compare the submitted plain-text password with the stored hash.
  - **Success Handling**:
    - Sets `$_SESSION['user_id']` and `$_SESSION['username']`.
    - **Cookie Creation**: Uses `setcookie()` to create two cookies (`logged_in_user` and `logged_in_username`). The expiration time is set to `time() + (86400 * 30)`, which translates to 30 days. The `"/"` parameter ensures the cookie is available across the entire domain.
    - Redirects to `index.php`.

## 5. Dashboard (`index.php`)
- `session_start()`: Required to access `$_SESSION`.
- **Authentication Check**:
  - First, checks if `$_SESSION['user_id']` is set.
  - If not, it checks if the tracking cookies (`logged_in_user` and `logged_in_username`) are present. If they are, it re-establishes the session.
  - If neither a session nor a cookie exists, the user is unauthenticated and redirected to `login.php`.
- Displays a personalized welcome message using `htmlspecialchars($_SESSION['username'])` to prevent XSS attacks when rendering user data.

## 6. Logout (`logout.php`)
- `session_start()`: Initiates access to the session.
- `session_unset()`: Frees all session variables.
- `session_destroy()`: Destroys the active session on the server.
- **Cookie Deletion**: To delete cookies, `setcookie()` is called with the exact same names, but the expiration time is set to a time in the past (`time() - 3600`). This forces the browser to discard the cookies immediately.
- Redirects the user back to `login.php`.

## 7. Styling (`style.css`)
- Defines a clean, light-themed user interface.
- Applies a soft background (`#fafafa`) to the body.
- Uses Flexbox to vertically and horizontally center the `.container`.
- The primary accent color is a muted orange (`#e67e22`), used for buttons, links, and input focus states.
- Button hover effects and soft input borders enhance user experience.

# Q11 - Concurrent Session Limiter (PHP & MySQL)

This project demonstrates how to limit the maximum number of concurrent sessions for a specific user to 3, and auto-expire sessions after 5 minutes of inactivity.

## Features
- **Concurrent Session Limit**: Allows a maximum of 3 active logins per username.
- **Session Timeout**: Sessions automatically expire if the user is inactive for 5 minutes.
- **Database Tracking**: Uses MySQL to track active `session_id`s and their last activity timestamps.
- **Auto Cleanup**: Old sessions are automatically wiped from the database to free up slots for new logins.

## Requirements
- PHP 8.0+
- XAMPP / WAMP (for MySQL)

## How to run this project

1. Start your XAMPP Control Panel and ensure both **Apache** and **MySQL** are running.
2. Copy the `q11` folder into your XAMPP `htdocs` directory (e.g., `C:\xampp\htdocs\q11`).
3. Open your browser and navigate to:
   `http://localhost/q11/setup.php`
   This will automatically create the required `q11_db` database and the `active_sessions` table.
4. Once setup is successful, click the link to go to `http://localhost/q11/index.php`.
5. **Testing**: 
   - Login with a username (e.g., `testuser`).
   - Open an incognito window or a different browser and login with the exact same username.
   - Do this 3 times. On the 4th attempt, you will be blocked and see the concurrent session limit error. Wait 5 minutes without refreshing the dashboard, and the old sessions will expire, allowing you to login again.

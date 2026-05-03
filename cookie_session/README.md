# Q4 - Form Processing, Sessions, and Cookies (PHP)

This project demonstrates HTML form handling using both POST and GET methods, validating email formats natively in PHP, and securely managing user authentication using Sessions and Cookies.

## Features Implemented
1. **HTML Form**: Includes inputs for Name, Email, and Password.
2. **Form Processing**: 
   - Uses **POST** for secure login authentication (`index.php`).
   - Uses **GET** for querying/submitting non-sensitive data (`get_demo.php`).
3. **Email Validation**: Validates the email on the server side using PHP's `filter_var`.
4. **Cookies**: Generates a long-lasting cookie that stores the username upon successful login.
5. **Session-based Login**: Implements an active session upon login which protects the `dashboard.php` route.

## Requirements
- PHP 8.0+
- XAMPP / WAMP or PHP built-in server.

## How to run this project

1. Open your terminal and navigate to the `q4` directory.
2. Start the PHP built-in development server by running:
   ```bash
   php -S localhost:8000
   ```
   *Alternatively, you can copy the `q4` folder into your XAMPP `htdocs` directory.*
3. Open your web browser and navigate to `http://localhost:8000/` (or your XAMPP local URL).
4. **Testing**: 
   - You can test the POST login on the main page. 
   - A cookie will remember your name.
   - Click "Try GET Method Demo" at the bottom to test URL-based query processing.

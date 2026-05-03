# Airplane Seat Booking - Code Documentation

This document explains the logic, architecture, and code structure of the Airplane Seat Booking project. The project is intentionally designed to be lightweight, utilizing file-based storage (`seats.json`) rather than a full relational database, ensuring easy setup and portability.

## 1. Architecture Overview

The system follows a simple client-server model utilizing PHP for backend processing and HTML/CSS for the frontend display.
The state management is entirely file-based, avoiding the need for MySQL configuration.

### Core Components:
- **Presentation Layer (Frontend):** `index.php` and `style.css`. These generate the user interface, displaying the current status of the airplane seats and providing a form for user input.
- **Application Logic (Backend):** `book.php` and embedded PHP within `index.php`. This handles reading/writing data, form submission processing, and session management for feedback messages.
- **Data Persistence:** `seats.json`. A JSON file acts as the database, storing an array representing the 40 seats.

## 2. File-by-File Explanation

### 2.1. `index.php` (Main Interface and Data Initialization)

This file serves as the main entry point and the view for the application.

**Data Initialization:**
When the file is accessed, it begins a PHP session (`session_start()`) to handle success/error messages across page redirects.
It defines `$dataFile = 'seats.json'` and `$totalSeats = 40`.
It checks if `seats.json` exists.
- If it does **not** exist (first run): It initializes an array of 40 elements, all set to `false` (meaning available). It then encodes this array into JSON format and writes it to `seats.json` using `file_put_contents`.
- If it **does** exist: It reads the contents of the file (`file_get_contents`) and decodes the JSON back into a PHP associative array (`json_decode(..., true)`), storing the state of all seats.

**Message Handling:**
It checks if a message is stored in the `$_SESSION['message']` variable (set by `book.php`). If present, it retrieves it for display and unsets it so it only shows once.

**UI Generation:**
The HTML structure defines a two-column layout (on desktop).
- **The Airplane Map:** A loop (`foreach ($seats as $seatNumber => $isBooked)`) iterates through the seat array. For every seat, it generates a `<div>`. It uses a ternary operator (`$isBooked ? 'booked' : 'available'`) to apply the appropriate CSS class based on the seat's boolean state. The seat number is printed inside the div.
- **The Booking Form:** An HTML form submits via `POST` to `book.php`. It includes a number input restricted between 1 and `$totalSeats`.
- **The Reset Form:** A separate form submits a hidden input (`action=reset`) to `book.php` to clear all data.

### 2.2. `book.php` (Processing Logic)

This file strictly handles backend data mutation; it does not render any HTML.

**Processing Flow:**
1.  **Session & File Setup:** It starts the session and defines the target data file and seat count.
2.  **Request Check:** It verifies that the request method is `POST`.
3.  **Action Routing:**
    -   **Reset Action:** If `$_POST['action'] === 'reset'`, it creates a fresh array of 40 `false` values, overwrites the `seats.json` file, and sets a session message confirming the reset.
    -   **Booking Action:** If `$_POST['seat_number']` is provided:
        -   It sanitizes the input using `intval()` to ensure it's an integer.
        -   **Validation:** It checks if the seat number is within the valid range (1 to 40).
        -   **Availability Check:** It reads the current state from `$seats[$seatNumber]`.
        -   If `false` (available): It changes the value to `true`, saves the updated array back to `seats.json`, and sets a success message.
        -   If `true` (booked): It sets an error message indicating the seat is taken.
4.  **Redirect:** After processing either action, it uses `header('Location: index.php')` to redirect the user back to the main page. The `exit()` ensures the script terminates immediately after sending the redirect header.

### 2.3. `style.css` (Aesthetics and Layout)

The stylesheet defines the visual identity of the application.

**Key Design Principles:**
-   **CSS Variables:** Uses `:root` variables for colors (e.g., `--primary-color: #0ea5e9`) to maintain consistency and allow for easy theme changes.
-   **Flexbox & Grid:** Utilizes Flexbox (`.layout`) for the main side-by-side structure and CSS Grid (`.seats`) to create the airplane seating arrangement.
-   **Aisle Simulation:** To make the grid look like a real airplane (e.g., 2 seats, aisle, 2 seats), it uses `grid-template-columns: repeat(4, 1fr)` and adds a `margin-right` to every second seat (`.seat:nth-child(2n)`) while removing it from the fourth (`.seat:nth-child(4n)`).
-   **Interactive States:** Provides clear visual feedback. Available seats turn blue and lift slightly on hover. Booked seats are grayed out, show a "not-allowed" cursor, and have no hover effect.

### 2.4. `seats.json` (Data Storage)

This file acts as a simple key-value store. It contains a serialized JSON array representing the boolean state of seats 1 through 40. Example:
```json
{"1":false,"2":true,"3":false,"4":false,"5":false,...}
```
`false` indicates unbooked, `true` indicates booked.

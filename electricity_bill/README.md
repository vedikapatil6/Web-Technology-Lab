# Q6 - Electricity Bill Calculator

A responsive, single-page PHP application that calculates the electricity bill based on specified unit consumption slabs.

## Features
- **Tiered Calculation**: Automatically calculates the correct rate based on the number of units consumed:
  - First 50 units @ Rs. 3.50/unit
  - Next 100 units @ Rs. 4.00/unit
  - Next 100 units @ Rs. 5.20/unit
  - Above 250 units @ Rs. 6.50/unit
- **Validation**: Ensures the user inputs a valid positive number.
- **Responsive UI**: Adjusts perfectly to mobile, tablet, and desktop screens.
- **Light Theme**: A simple and elegant interface using only 3 main colors (emerald green, white, and light gray).

## How to run this project

### Option A: Using PHP Built-in Server
1. Ensure you have PHP installed on your system.
2. Open your terminal or command prompt and navigate to the `q6` folder.
3. Run the following command:
   ```bash
   php -S localhost:8000
   ```
4. Open your web browser and go to `http://localhost:8000/index.php`.

### Option B: Using XAMPP / WAMP
1. Copy the `q6` folder into your web server's root directory (`htdocs` for XAMPP, `www` for WAMP).
2. Start the Apache server from your control panel.
3. Open your web browser and navigate to `http://localhost/q6/index.php` (adjust the URL if your folder is placed differently).

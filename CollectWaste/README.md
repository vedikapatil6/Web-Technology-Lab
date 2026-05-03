# Waste Collection System

A simple web-based system to register and manage waste collection requests. Built using PHP and MySQL.

## Features
- Users can submit a waste collection request indicating the waste type and location.
- Automatic database and table creation upon running the application.
- Authority dashboard to view and manage incoming requests.
- Mark requests as "Collected" once the waste has been picked up.
- Clean, light-themed UI with a minimalistic color palette.

## Prerequisites
- XAMPP, WAMP, or any local server supporting PHP and MySQL.
- MySQL server running.

## How to Run This Project
1. Start your local server (e.g., Apache and MySQL in XAMPP control panel).
2. Clone or place the `CollectWaste` directory inside your server's root folder (`htdocs` for XAMPP, `www` for WAMP).
3. Open your web browser.
4. Navigate to `http://localhost/CollectWaste/` to view the user submission form.
5. The system will automatically create a database named `waste_management` and the required `waste_requests` table. No manual database setup is required.
6. To access the Authority Dashboard, click on the "Go to Authority Dashboard" link on the home page, or navigate to `http://localhost/CollectWaste/admin.php`.

# Service Complaint Management System

A simple web-based complaint registration system built with PHP and MySQL, designed for users to lodge complaints against public service organizations like PMC, PMT, MSEB, and others.

## Features
- **Submit Complaints**: Users can easily submit details of issues they are facing along with the name of the organization.
- **View Complaints**: A separate page to view all logged complaints chronologically.
- **Clean UI**: Uses a simple, modern light-themed interface with a minimal 3-color palette (Dark Blue, Light Blue, Light Grey/White).
- **Responsive Design**: The application uses basic CSS flexbox features to ensure it looks reasonable on different screen sizes.

## How to Run This Project

### Prerequisites
- You need a local development environment like [XAMPP](https://www.apachefriends.org/), WAMP, or MAMP installed on your computer.

### Setup Instructions

1. **Start the Server**
   - Open your XAMPP/WAMP control panel.
   - Start the **Apache** and **MySQL** modules.

2. **Database Configuration**
   - Open your web browser and navigate to `http://localhost/phpmyadmin/`.
   - You can either manually create a database named `service_complaints_db` and run the queries found in `setup.sql`, OR:
   - Go to the "Import" tab in phpMyAdmin.
   - Choose the `setup.sql` file located in this project's folder.
   - Click "Go" to execute the script. This will automatically create the database and the required `complaints` table.

3. **Deploy the Project**
   - Copy this entire `ServiceComplaints` folder.
   - Paste it into your local server's document root directory:
     - For XAMPP: `C:\xampp\htdocs\`
     - For WAMP: `C:\wamp\www\`

4. **Access the Application**
   - Open your web browser.
   - Navigate to `http://localhost/ServiceComplaints/index.php`.
   - The application is now ready to use!

## Files Structure
- `index.php`: The main form for submitting complaints.
- `view.php`: The page to view all submitted complaints.
- `db.php`: Handles the PDO connection to the MySQL database.
- `style.css`: Contains all styling information.
- `setup.sql`: Database schema creation file.
- `Code_Explanation.md`: Detailed breakdown of the application logic.

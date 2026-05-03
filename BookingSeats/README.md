# Airplane Seat Booking System

A web-based airplane seat booking application built using PHP, HTML, and CSS. This project features a visually appealing, responsive UI to book seats and displays real-time seat availability in a plane layout. It does not require a database, using a simple JSON file to store the bookings persistently.

## Features

- **Visual Seat Map**: Displays an airplane layout with seats clearly marked as available or booked.
- **Seat Booking**: Users can enter a seat number to book an available seat.
- **Real-time Updates**: The seat map reflects changes immediately after booking.
- **Reset Functionality**: Includes a convenient button to reset all bookings and start fresh.
- **Responsive Design**: The application works well on desktop and mobile screens.
- **Clean UI**: Uses a light theme with a minimal color palette (Blue, Slate, White).
- **Persistent Data**: Booking states are stored in a `seats.json` file.

## Technologies Used

- PHP (Logic & File Handling)
- HTML (Structure)
- CSS (Styling & Layout)

## Prerequisites

To run this project locally, you need:

1. A local web server like **XAMPP**, **WAMP**, or **MAMP**.
2. PHP installed on your system (included in XAMPP/WAMP/MAMP).

## How to Run This Project

Follow these steps to set up and run the project:

### Step 1: Install a Local Server
If you haven't already, download and install [XAMPP](https://www.apachefriends.org/index.html) (or an equivalent server).

### Step 2: Locate the Web Root Directory
Find the `htdocs` directory (for XAMPP) or `www` directory (for WAMP) on your computer.
- XAMPP on Windows: `C:\xampp\htdocs\`
- XAMPP on Mac: `/Applications/XAMPP/htdocs/`
- WAMP on Windows: `C:\wamp\www\`

### Step 3: Copy the Project
Copy the `BookingSeats` folder containing this project and paste it into your local server's web root directory (`htdocs` or `www`).

### Step 4: Ensure Write Permissions
The PHP script needs to create and write to a file named `seats.json`. Ensure the `BookingSeats` folder has the necessary write permissions.

**On Windows:** This is usually fine by default.

**On Mac/Linux:** You may need to grant write permissions if you encounter errors when trying to book a seat. To do this:
1. Open the **Terminal** application.
2. Navigate to your server's `htdocs` folder (e.g., `cd /Applications/XAMPP/htdocs/` or `cd /Applications/MAMP/htdocs/`).
3. Run the following command to give the server read/write access to the folder:
   ```bash
   chmod -R 777 BookingSeats
   ```

### Step 5: Start the Server
Open the XAMPP Control Panel (or your server's control panel) and start the **Apache** service.

### Step 6: Access the Application
Open your web browser and navigate to the following URL:

```
http://localhost/BookingSeats/index.php
```
*(Note: If you placed the folder inside another subdirectory or changed the port, adjust the URL accordingly).*

## Project Structure

```
BookingSeats/
├── index.php         # The main UI containing the seat map and booking form
├── book.php          # The PHP logic to handle booking processing and resets
├── style.css         # The stylesheet for the application
├── seats.json        # (Auto-generated) Stores the booking states persistently
├── README.md         # This documentation file
└── Documentation.md  # Detailed code explanation (Logic & Architecture)
```

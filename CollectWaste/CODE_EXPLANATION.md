# Code Explanation: Waste Collection System

This document provides a detailed breakdown of the logic and architecture behind the Waste Collection System.

## Architecture Overview
The application follows a simple monolithic architecture using vanilla PHP for server-side logic and HTML/CSS for the presentation layer. It consists of three main components:
- Database Connection and Initialization (`db.php`)
- User Interface / Form Submission (`index.php`)
- Authority Dashboard (`admin.php`)

## File Breakdown

### db.php
This file handles the database connection using the `mysqli` extension. 
It connects to the MySQL server using default credentials (root, no password).
Upon establishing a connection, it executes SQL queries to ensure that the database (`waste_management`) and the necessary table (`waste_requests`) exist. This automatic schema initialization allows the application to run immediately without requiring manual database imports.

### index.php
This file serves as the main entry point for users requesting waste collection.
- **Presentation**: It displays an HTML form with fields for `waste_type` (dropdown) and `location` (textarea).
- **Logic**: When the form is submitted via POST, it captures the inputs and prepares an SQL `INSERT` statement. Prepared statements are used to prevent SQL injection.
- **Feedback**: Upon successful insertion, a success message is displayed to the user confirming that the concerned authority has been notified.

### admin.php
This file is the dashboard for the concerned authority to manage waste.
- **Logic**: It runs a `SELECT` query to fetch all waste requests from the database, ordered by the most recent first.
- **Action Handling**: If the authority clicks the "Mark as Collected" button, a GET request is sent with the `collect_id`. The script intercepts this, executes an `UPDATE` query to change the status of that specific record to 'Collected', and reloads the page.
- **Presentation**: The requests are displayed in a tabular format. Conditional rendering is used to change the visual status indicator and show or hide the action button based on the current status of the request.

### style.css
This stylesheet ensures a clean, lightweight, and modern UI.
- It uses a minimal color palette consisting of a light gray background (`#f4f7f6`), white container (`#ffffff`), and green (`#27ae60`) and blue (`#2980b9`) accents for interactive elements.
- Flexbox is utilized to center the main containers on the screen.
- Form inputs and tables are styled for maximum readability and ease of use.

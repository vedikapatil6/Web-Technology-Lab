# Q10 - Student Registration System (Node.js)

A lightweight Node.js Student Registration System that stores student details into a local database and displays them back to the user via REST APIs.

## Features Implemented
1. **Node.js Configuration**: Set up an Express server running on port 3000.
2. **Database Integration**: Used `sqlite3` to instantly create and connect to a local `.sqlite` database file without requiring complex MySQL setups.
3. **Insert Records**: Created a `POST /api/students` endpoint that successfully maps HTML form inputs (Name, Email, Course) into the database.
4. **Retrieve Records**: Created a `GET /api/students` endpoint to fetch all registered students.
5. **Display Student List**: A dynamic HTML UI that automatically calls the GET API endpoint on page load and populates a sleek data table.

## Requirements
- Node.js (v14 or higher)

## How to run this project

1. Open your terminal and navigate to the `q10` directory.
2. Install the necessary dependencies by running:
   ```bash
   npm install
   ```
3. Start the Node.js server by running:
   ```bash
   npm start
   ```
4. Once you see `Server is running on http://localhost:3000` in the terminal, open your web browser.
5. Navigate to `http://localhost:3000` to interact with the frontend UI.

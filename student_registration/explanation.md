# Detailed Code Explanation — Q10

This document explains the architecture and routing logic behind the Node.js Student Registration System.

## 1. Database Configuration
The application leverages the `sqlite3` module. This is ideal because it creates a lightweight, serverless database file (`database.sqlite`) locally inside the project folder. Upon server startup, `db.serialize()` is triggered to ensure the `students` table is created if it does not already exist, specifying `id` (Auto-increment), `name`, `email` (Unique), and `course`.

## 2. API Endpoints
The backend is built with Express.js and defines two main RESTful API routes:
- **`POST /api/students`**: Listens for incoming form submissions. It validates that `name`, `email`, and `course` are present. Then it utilizes a prepared SQLite statement (`db.prepare`) to securely bind the variables and prevent SQL injection. It returns HTTP 201 on success.
- **`GET /api/students`**: Listens for fetch requests from the browser. It queries the database using `db.all('SELECT * FROM students')` and returns an array of student objects serialized in JSON format.

## 3. Frontend Interaction
The frontend consists of static files (`index.html`, `style.css`, `app.js`) served by the `express.static` middleware. 
- The `app.js` script handles the logic. It uses the `fetch` API to send a POST request containing the JSON stringified form data to the server.
- The `loadStudents` asynchronous function fetches the JSON array of students from the GET endpoint and dynamically constructs HTML `<tr>` and `<td>` elements to display the data on the screen.

## 4. UI & Aesthetics
The UI complies with the constraint of using only a light theme with 3 specific colors. It uses `#ffffff` for cards, `#f8fafc` for the background, and an accent Teal `#0d9488` for buttons and headers. As per the requirements, there are no comments in any of the `.js`, `.html`, or `.css` source files.

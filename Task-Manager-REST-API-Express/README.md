# Task Manager REST API (Express.js)

A lightweight Task Manager project built with Express.js.
It provides REST API endpoints for managing daily tasks and includes a simple browser UI with a light theme.

## Features

- Add a new task
- Retrieve all tasks
- Update task status (`pending` or `completed`)
- Delete only completed tasks
- JSON response format for all API endpoints
- Simple frontend UI (light theme, minimal colors)

## Tech Stack

- Node.js
- Express.js
- Vanilla HTML, CSS, JavaScript (frontend)

## Project Structure

```text
35/
  server.js
  package.json
  README.md
  CODE_EXPLANATION.md
  public/
    index.html
    styles.css
    script.js
```

## How to Run This Project

### 1) Prerequisites

- Install Node.js (v16+ recommended)
- npm comes bundled with Node.js

### 2) Install dependencies

Open terminal in the project folder and run:

```bash
npm install
```

### 3) Start the server

```bash
npm start
```

### 4) Open the app

Visit:

`http://localhost:3000`

The UI is served from the Express app.

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

### 1. Add Task

- **Method:** `POST`
- **Endpoint:** `/api/tasks`
- **Body (JSON):**

```json
{
  "title": "Complete lab assignment",
  "description": "Finish Express Task Manager"
}
```

- **Success Response:** `201 Created`

### 2. Get All Tasks

- **Method:** `GET`
- **Endpoint:** `/api/tasks`
- **Success Response:** `200 OK`

### 3. Update Task Status

- **Method:** `PATCH`
- **Endpoint:** `/api/tasks/:id/status`
- **Body (JSON):**

```json
{
  "status": "completed"
}
```

- `status` must be either `pending` or `completed`.

### 4. Delete Completed Task

- **Method:** `DELETE`
- **Endpoint:** `/api/tasks/:id`
- Only tasks with status `completed` can be deleted.

## Sample JSON Response

```json
{
  "success": true,
  "message": "Task added successfully.",
  "data": {
    "id": 1,
    "title": "Complete lab assignment",
    "description": "Finish Express Task Manager",
    "status": "pending",
    "createdAt": "2026-04-29T18:30:00.000Z"
  }
}
```

## Notes

- Data is currently stored in-memory (`tasks` array), so it resets whenever the server restarts.
- You can later connect a database (MongoDB/MySQL/PostgreSQL) if needed.

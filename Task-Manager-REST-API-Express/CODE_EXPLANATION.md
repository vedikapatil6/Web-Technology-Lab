# Detailed Code Explanation

This document explains how the Task Manager application works internally.

## 1) Backend Overview (`server.js`)

The backend is built with Express.js and handles all task operations through REST endpoints.

### Core setup

- `express.json()` middleware parses JSON request bodies.
- `express.static("public")` serves frontend files (HTML/CSS/JS).
- The server runs on `PORT` (defaults to `3000`).

### In-memory storage

Two variables hold application state:

- `tasks`: array storing task objects
- `nextTaskId`: numeric counter for generating unique IDs

Each task follows this shape:

```json
{
  "id": 1,
  "title": "Task title",
  "description": "Optional details",
  "status": "pending",
  "createdAt": "ISO timestamp"
}
```

### API Route: `GET /api/tasks`

- Returns all tasks in JSON.
- Includes:
  - `success` boolean
  - `count` total tasks
  - `data` array of task objects

### API Route: `POST /api/tasks`

- Accepts `title` (required) and `description` (optional).
- Validates that `title` is a non-empty string.
- Creates a new task with:
  - Auto-generated ID
  - Default status `pending`
  - Current timestamp
- Pushes task into `tasks` array.
- Returns `201` with created task object.

### API Route: `PATCH /api/tasks/:id/status`

- Accepts task ID from URL.
- Accepts `status` from body.
- Validation:
  - Status must be `"pending"` or `"completed"`.
  - Task with the given ID must exist.
- Updates only the `status` field.
- Returns updated task in JSON.

### API Route: `DELETE /api/tasks/:id`

- Accepts task ID from URL.
- Validates:
  - Task must exist.
  - Task must already be `completed`.
- Removes task using `splice`.
- Returns deleted task in response.

This rule ensures users do not accidentally delete pending tasks.

## 2) Frontend Overview (`public` folder)

The frontend is intentionally simple and uses plain HTML, CSS, and JavaScript.

### `index.html`

Contains:

- App heading
- Form for creating a task
  - Title input
  - Description textarea
  - Submit button
- Task list section
  - Refresh button
  - Message area
  - Dynamic task container

### `styles.css`

The UI follows a light theme with a minimal palette:

- Light background color
- White card surfaces
- Blue accent for action buttons

Layout choices:

- Centered container
- Card-based sections
- Rounded borders
- Simple spacing and typography

### `script.js`

Main responsibilities:

1. **Create task**
   - On form submit, sends `POST /api/tasks`.
   - Displays success/error message.
   - Refreshes list.

2. **Read tasks**
   - `loadAndRenderTasks()` fetches `GET /api/tasks`.
   - `renderTasks()` builds task cards dynamically.

3. **Update status**
   - Uses event delegation on task list.
   - Button click triggers `PATCH /api/tasks/:id/status`.
   - Toggles between `pending` and `completed`.

4. **Delete task**
   - Sends `DELETE /api/tasks/:id`.
   - Backend allows deletion only when task is completed.

5. **User feedback**
   - `showMessage()` displays operation status and errors.

## 3) Request-Response Flow

1. User interacts with UI (add/toggle/delete).
2. Browser sends fetch request to Express API.
3. Express validates input and updates memory state.
4. API responds in JSON.
5. Frontend refreshes list to show latest data.

## 4) Design Decisions

- **Simple memory storage** for fast setup and lab-exam suitability.
- **Strict status values** (`pending/completed`) to keep data consistent.
- **Delete restriction** (only completed tasks) to enforce safer task lifecycle.
- **Separate documentation files**:
  - `README.md` for usage and execution
  - `CODE_EXPLANATION.md` for implementation details

## 5) Possible Improvements

- Add persistent database support.
- Add due dates and priorities.
- Add filtering (`all`, `pending`, `completed`).
- Add unit/integration tests.
- Add authentication for multi-user task lists.

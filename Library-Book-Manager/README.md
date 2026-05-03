# Library Book Manager (Node.js + SQLite)

This project is a simple Node.js application for managing library books.  
Librarians can:
- add new books to the database
- view all available books in the browser

It uses a **light theme** UI and only 2-3 core colors.

## Features

- Creates and uses a `books` table with:
  - `book_id` (auto-increment primary key)
  - `title`
  - `author`
  - `year`
- Insert book records using a Node.js API (`POST /api/books`)
- Retrieve all books using a Node.js API (`GET /api/books`)
- Display books in browser with a simple UI
- Runs on **port 8095**

## Tech Stack

- Node.js
- Express.js
- SQLite3
- HTML, CSS, Vanilla JavaScript (frontend)

## Project Structure

- `server.js` - Express server, SQLite setup, and API routes
- `library.db` - SQLite database file (auto-created on first run)
- `public/index.html` - Browser UI
- `public/styles.css` - Light theme styling
- `public/app.js` - Frontend logic for add/list books
- `README.md` - Setup and run guide
- `CODE_EXPLANATION.md` - Detailed implementation explanation

## How to Run This Project

1. Open terminal in project folder:
   - `d:\SEM-6\WT\LAB EXAM\27-new`

2. Install dependencies:
   - `npm install`

3. Start the app:
   - `npm run dev`
   - (or `npm start`)

4. Open browser:
   - [http://localhost:8095](http://localhost:8095)

## API Endpoints

### 1) Add Book
- **Method:** `POST`
- **URL:** `/api/books`
- **Body (JSON):**

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "year": 2018
}
```

### 2) Get All Books
- **Method:** `GET`
- **URL:** `/api/books`
- **Response:** array of book objects

## UI Theme & Colors

The UI uses a minimal light design with 3 main colors:
- `#f4f4f4` - page background
- `#ffffff` - cards/surfaces
- `#1f1f1f` - main text and buttons

## Validation Rules

- `title`, `author`, and `year` are required
- `year` must be a valid number

## Quick Test Flow

1. Start app and open browser.
2. Add a few books through the form.
3. Confirm success message is shown.
4. Click **Refresh List**.
5. Verify books appear with `book_id`, title, author, and year.

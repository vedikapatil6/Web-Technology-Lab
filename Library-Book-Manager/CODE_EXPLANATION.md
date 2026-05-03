# Detailed Code Explanation

This document explains how the **Library Book Manager** works internally.

## 1) Server Layer (`server.js`)

`server.js` is the backend entry point. It handles database setup, API routes, and static frontend hosting.

### 1.1 Imports and App Setup

- `express` is used to build the API server.
- `sqlite3` is used for a lightweight relational database.
- `path` + `fileURLToPath` are used to build safe absolute paths in ES modules.

The app is configured to run on:
- **Port:** `8095`

### 1.2 Database Initialization

```js
const db = new sqlite3.Database(path.join(__dirname, "library.db"));
```

This creates/opens the `library.db` file in the project root.

Then table creation runs once on startup:

```sql
CREATE TABLE IF NOT EXISTS books (
  book_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  year INTEGER NOT NULL
)
```

Why this design:
- `book_id` uniquely identifies each book.
- `AUTOINCREMENT` automatically assigns IDs.
- `NOT NULL` enforces required fields.

### 1.3 Middleware

- `express.json()` parses incoming JSON request bodies.
- `express.static(...)` serves frontend files from the `public` folder.

This allows one server to handle both:
- API endpoints (`/api/books`)
- Browser UI (`/`)

### 1.4 API Endpoint: Add Book (`POST /api/books`)

Flow:
1. Read `title`, `author`, `year` from request body.
2. Validate required fields.
3. Validate `year` is numeric.
4. Insert row into database with parameterized query.
5. Return success response with inserted record info.

Security note:
- Parameterized query (`VALUES (?, ?, ?)`) helps prevent SQL injection.

### 1.5 API Endpoint: Get All Books (`GET /api/books`)

Flow:
1. Query `books` table.
2. Sort by latest first (`ORDER BY book_id DESC`).
3. Return array of book objects.

This endpoint is consumed by the browser to render the full book list.

## 2) Frontend Structure (`public/index.html`)

The page has two cards:

1. **Add Book**
   - Form inputs: title, author, year
   - Submit button to send data to backend
   - Message area for feedback

2. **Available Books**
   - Refresh button
   - Container to display book items

This keeps the UI very simple and clear for librarians.

## 3) Frontend Logic (`public/app.js`)

### 3.1 DOM References

The script stores references to:
- form
- message area
- list container
- refresh button

### 3.2 Fetch All Books

`fetchBooks()` sends `GET /api/books` and renders:
- "No books available." if empty
- card-like entries if books exist

Each entry displays:
- `title`
- `author`
- `year`
- `book_id`

### 3.3 Add Book Flow

On form submit:
1. Prevent default page refresh.
2. Build payload from form values.
3. Send `POST /api/books`.
4. Show success/error message.
5. Reset form on success.
6. Reload list immediately.

This gives instant visual confirmation to users.

## 4) Styling (`public/styles.css`)

The UI is intentionally minimal and light-themed.

Core colors used:
- `#f4f4f4` - background
- `#ffffff` - cards
- `#1f1f1f` - text/buttons

Design characteristics:
- centered content
- clear section cards
- simple form controls
- readable book list items

## 5) Requirement Mapping

1. **Create Book table/collection**  
   - Implemented in SQLite with table `books` in `server.js`.

2. **Insert book records into database**  
   - Implemented by `POST /api/books`.

3. **Retrieve book data using Node.js API**  
   - Implemented by `GET /api/books`.

4. **Display book details in browser**  
   - Implemented in `public/index.html` + `public/app.js`.

5. **Simple UI, light theme, 2-3 colors**  
   - Implemented in `public/styles.css`.

6. **Run on port 8095**  
   - Implemented in `server.js` with `const PORT = 8095`.

## 6) Runtime Lifecycle

1. Start server (`npm run dev` or `npm start`).
2. Server ensures DB + table exist.
3. User opens browser at `http://localhost:8095`.
4. Frontend fetches and renders book list.
5. User adds books through form.
6. Backend stores records in SQLite.
7. Frontend refreshes list and displays latest records.

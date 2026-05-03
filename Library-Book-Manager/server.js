import express from "express";
import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 8095;

const db = new sqlite3.Database(path.join(__dirname, "library.db"));

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS books (
      book_id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      year INTEGER NOT NULL
    )
  `);
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/books", (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).json({ message: "title, author and year are required." });
  }

  const parsedYear = Number(year);
  if (Number.isNaN(parsedYear)) {
    return res.status(400).json({ message: "year must be a valid number." });
  }

  const query = "INSERT INTO books (title, author, year) VALUES (?, ?, ?)";
  db.run(query, [title.trim(), author.trim(), parsedYear], function onInsert(error) {
    if (error) {
      return res.status(500).json({ message: "Unable to add book record." });
    }

    return res.status(201).json({
      message: "Book added successfully.",
      book: {
        book_id: this.lastID,
        title: title.trim(),
        author: author.trim(),
        year: parsedYear,
      },
    });
  });
});

app.get("/api/books", (_req, res) => {
  db.all("SELECT book_id, title, author, year FROM books ORDER BY book_id DESC", [], (error, rows) => {
    if (error) {
      return res.status(500).json({ message: "Unable to fetch book records." });
    }

    return res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Library app is running at http://localhost:${PORT}`);
});

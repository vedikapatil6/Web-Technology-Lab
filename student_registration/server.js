import express from 'express';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        course TEXT NOT NULL
    )`);
});

app.post('/api/students', (req, res) => {
    const { name, email, course } = req.body;
    
    if (!name || !email || !course) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const stmt = db.prepare('INSERT INTO students (name, email, course) VALUES (?, ?, ?)');
    stmt.run([name, email, course], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Email already exists or database error' });
        }
        res.status(201).json({ id: this.lastID, name, email, course });
    });
    stmt.finalize();
});

app.get('/api/students', (req, res) => {
    db.all('SELECT * FROM students', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to retrieve students' });
        }
        res.json(rows);
    });
});

app.put('/api/students/:id', (req, res) => {
    const { name, email, course } = req.body;
    const { id } = req.params;
    
    if (!name || !email || !course) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const stmt = db.prepare('UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?');
    stmt.run([name, email, course, id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ id, name, email, course });
    });
    stmt.finalize();
});

app.delete('/api/students/:id', (req, res) => {
    const { id } = req.params;
    const stmt = db.prepare('DELETE FROM students WHERE id = ?');
    stmt.run([id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete' });
        }
        res.json({ message: 'Deleted successfully' });
    });
    stmt.finalize();
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

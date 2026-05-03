const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3005;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store for blogs
let blogs = [
    {
        id: '1',
        title: 'Welcome to the Blog API',
        content: 'This is the first blog post, pre-populated in memory. You can edit or delete this post.',
        author: 'System Admin',
        createdAt: new Date().toISOString()
    }
];

// Helper to generate unique IDs
const generateId = () => Date.now().toString();

// ==========================================
// REST API Routes
// ==========================================

// 1. Get all blogs
app.get('/api/blogs', (req, res) => {
    res.status(200).json(blogs);
});

// 2. Get a single blog by ID
app.get('/api/blogs/:id', (req, res) => {
    const blogId = req.params.id;
    const blog = blogs.find(b => b.id === blogId);
    
    if (!blog) {
        return res.status(404).json({ error: 'Blog post not found' });
    }
    
    res.status(200).json(blog);
});

// 3. Create a new blog
app.post('/api/blogs', (req, res) => {
    const { title, content, author } = req.body;
    
    // Simple validation
    if (!title || !content || !author) {
        return res.status(400).json({ error: 'Title, content, and author are required' });
    }
    
    const newBlog = {
        id: generateId(),
        title,
        content,
        author,
        createdAt: new Date().toISOString()
    };
    
    blogs.push(newBlog);
    res.status(201).json(newBlog);
});

// 4. Update an existing blog
app.put('/api/blogs/:id', (req, res) => {
    const blogId = req.params.id;
    const { title, content, author } = req.body;
    
    const blogIndex = blogs.findIndex(b => b.id === blogId);
    
    if (blogIndex === -1) {
        return res.status(404).json({ error: 'Blog post not found' });
    }
    
    // Update the blog (preserving the original ID and createdAt date)
    blogs[blogIndex] = {
        ...blogs[blogIndex],
        title: title || blogs[blogIndex].title,
        content: content || blogs[blogIndex].content,
        author: author || blogs[blogIndex].author
    };
    
    res.status(200).json(blogs[blogIndex]);
});

// 5. Delete a blog
app.delete('/api/blogs/:id', (req, res) => {
    const blogId = req.params.id;
    const blogIndex = blogs.findIndex(b => b.id === blogId);
    
    if (blogIndex === -1) {
        return res.status(404).json({ error: 'Blog post not found' });
    }
    
    // Remove the blog from the array
    blogs.splice(blogIndex, 1);
    
    res.status(200).json({ message: 'Blog post deleted successfully' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

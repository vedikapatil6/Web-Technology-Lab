const API_URL = '/api/blogs';

// DOM Elements
const blogForm = document.getElementById('blog-form');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const contentInput = document.getElementById('content');
const blogIdInput = document.getElementById('blog-id');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const blogList = document.getElementById('blog-list');

// State
let isEditing = false;

// Initialize app
document.addEventListener('DOMContentLoaded', fetchBlogs);

// Fetch all blogs
async function fetchBlogs() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        renderBlogs(data);
    } catch (error) {
        console.error('Error fetching blogs:', error);
        blogList.innerHTML = '<div class="no-data">Failed to load blog posts.</div>';
    }
}

// Render blogs to DOM
function renderBlogs(blogs) {
    if (!blogs || blogs.length === 0) {
        blogList.innerHTML = '<div class="no-data">No blog posts found. Create one above!</div>';
        return;
    }

    blogList.innerHTML = '';
    
    // Sort by newest first
    const sortedBlogs = blogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    sortedBlogs.forEach(blog => {
        const date = new Date(blog.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        blogCard.innerHTML = `
            <div class="blog-header">
                <div>
                    <h3 class="blog-title">${escapeHTML(blog.title)}</h3>
                    <div class="blog-meta">By ${escapeHTML(blog.author)} | ${date}</div>
                </div>
            </div>
            <div class="blog-content">${escapeHTML(blog.content)}</div>
            <div class="blog-actions">
                <button class="btn btn-edit" onclick="editBlog('${blog.id}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteBlog('${blog.id}')">Delete</button>
            </div>
        `;
        blogList.appendChild(blogCard);
    });
}

// Handle form submit (Create or Update)
blogForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const blogData = {
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        content: contentInput.value.trim()
    };

    try {
        if (isEditing) {
            // Update
            const id = blogIdInput.value;
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(blogData)
            });
            resetForm();
        } else {
            // Create
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(blogData)
            });
            resetForm();
        }
        
        // Refresh list
        fetchBlogs();
    } catch (error) {
        console.error('Error saving blog:', error);
        alert('Failed to save the blog post.');
    }
});

// Edit blog (populate form)
async function editBlog(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const blog = await response.json();
        
        // Populate form
        titleInput.value = blog.title;
        authorInput.value = blog.author;
        contentInput.value = blog.content;
        blogIdInput.value = blog.id;
        
        // Change UI state
        isEditing = true;
        formTitle.textContent = 'Edit Blog Post';
        submitBtn.textContent = 'Update Post';
        cancelBtn.classList.remove('hidden');
        
        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error fetching single blog:', error);
    }
}

// Delete blog
async function deleteBlog(id) {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        // If deleting the currently edited post, reset form
        if (isEditing && blogIdInput.value === id) {
            resetForm();
        }
        
        fetchBlogs();
    } catch (error) {
        console.error('Error deleting blog:', error);
        alert('Failed to delete the blog post.');
    }
}

// Reset form
function resetForm() {
    blogForm.reset();
    blogIdInput.value = '';
    isEditing = false;
    formTitle.textContent = 'Create New Blog';
    submitBtn.textContent = 'Publish Post';
    cancelBtn.classList.add('hidden');
}

// Cancel edit
cancelBtn.addEventListener('click', resetForm);

// Utility: Prevent XSS when injecting HTML
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

# Detailed Code Explanation & API Testing Guide

This document explains the technical implementation of the Express.js Blog API, its associated Frontend UI, and how to test the APIs using Postman.

## 1. Backend: The Express.js Server (`server.js`)

The backend is powered by Node.js and the `express` web framework. 

### Dependencies & Setup
```javascript
const express = require('express');
const cors = require('cors');
const path = require('path');
```
- **express**: The core routing and server framework.
- **cors**: Middleware that allows our frontend to make requests to the API without running into "Cross-Origin" security blocks (useful if frontend and backend ran on different ports).
- **path**: Built-in Node module used to safely construct file paths.

### Middleware
```javascript
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
```
- `express.json()` automatically parses incoming JSON payloads from `POST` and `PUT` requests, making them accessible via `req.body`.
- `express.static()` serves our HTML, CSS, and JS files directly from the `public` folder. If a user visits `http://localhost:3005/`, Express automatically sends `public/index.html`.

### Data Storage
```javascript
let blogs = [ ... ];
```
Instead of a database like MongoDB or MySQL, we store the blog posts in a JavaScript Array (`blogs`). This represents "In-Memory" storage. 
*Note:* Every time the server is restarted, the array resets, and any added/edited data is lost.

### API Routes (The REST Pattern)

#### GET `/api/blogs`
Returns the entire `blogs` array as a JSON response with status `200 OK`.

#### GET `/api/blogs/:id`
Uses `req.params.id` to extract the ID from the URL. It searches the array using `.find()`. If found, it returns the single blog object; if not, it returns a `404 Not Found`.

#### POST `/api/blogs`
Extracts `title`, `content`, and `author` from `req.body`. It performs basic validation, creates a new object with a generated timestamp/ID, pushes it to the `blogs` array, and returns a `201 Created` status with the new data.

#### PUT `/api/blogs/:id`
Finds the index of the existing blog using `.findIndex()`. If found, it updates the specific fields while preserving the original ID and `createdAt` timestamp. It returns the updated object.

#### DELETE `/api/blogs/:id`
Finds the index of the blog. If found, it removes it from the array using `.splice(index, 1)` and returns a success message.

---

## 2. Frontend Structure (`public/index.html` & `public/style.css`)

### HTML Layout
The HTML contains two main sections wrapped in a `<main>` container:
1. **The Form Section**: Holds inputs for Title, Author, Content, and buttons for "Publish" or "Cancel Edit". We use a hidden input `<input type="hidden" id="blog-id">` to store the ID of a post when we enter "Edit Mode".
2. **The List Section**: Contains a `div` (`#blog-list`) where JavaScript will dynamically inject the blog cards.

### CSS Theme (3 Colors)
The design uses vanilla CSS variables to maintain a strict light theme palette:
- `--bg-color: #f8fafc;` / `--card-bg: #ffffff;` (White / Off-white)
- `--primary: #2563eb;` (Deep Blue)
- `--text-main: #1e293b;` (Dark Charcoal)

---

## 3. Frontend Logic (`public/script.js`)

The JavaScript file handles connecting the UI to our Express API using the native `fetch()` API.

### Initial Load
`document.addEventListener('DOMContentLoaded', fetchBlogs);`
As soon as the HTML loads, `fetchBlogs()` is called. It makes a `GET` request to `/api/blogs`, parses the JSON, and passes it to `renderBlogs()`.

### Rendering Data (`renderBlogs`)
This function iterates through the blog array, creates HTML strings dynamically using template literals, and appends them to the DOM. It also sorts the array so the newest posts appear at the top.

### Form Submission (Create & Update)
When the user submits the form, `e.preventDefault()` stops the page from reloading.
- If `isEditing` is true, the script makes a `PUT` request to `/api/blogs/:id`.
- If `isEditing` is false, it makes a `POST` request to `/api/blogs`.
After a successful request, it calls `fetchBlogs()` again to pull the fresh data and updates the screen.

---

## 4. API Endpoints & Testing with Postman

You can use [Postman](https://www.postman.com/) to test the REST API without using the UI.
Base URL: `http://localhost:3005`

### 1. Read All Blogs
- **Method**: `GET`
- **URL**: `http://localhost:3005/api/blogs`
- **Postman Steps**: Select `GET`, paste the URL, and click **Send**. You should get an array of blog objects in JSON format.

### 2. Read a Single Blog
- **Method**: `GET`
- **URL**: `http://localhost:3005/api/blogs/:id` (Replace `:id` with a real blog ID)
- **Postman Steps**: First GET all blogs to copy an ID. Then paste the ID at the end of the URL, select `GET`, and click **Send**.

### 3. Create a Blog
- **Method**: `POST`
- **URL**: `http://localhost:3005/api/blogs`
- **Headers**: Add `Content-Type: application/json`
- **Body**: Select `raw` -> `JSON`. Paste the following:
  ```json
  {
    "title": "Postman Test Post",
    "author": "Tester",
    "content": "This is a post created via Postman."
  }
  ```
- **Postman Steps**: Click **Send**. You will receive a `201 Created` status and the new blog JSON object.

### 4. Update a Blog
- **Method**: `PUT`
- **URL**: `http://localhost:3005/api/blogs/:id` (Replace `:id` with the blog ID you want to edit)
- **Headers**: Add `Content-Type: application/json`
- **Body**: Select `raw` -> `JSON`. Provide the fields you want to update:
  ```json
  {
    "title": "Updated Title via Postman",
    "content": "This content was updated!"
  }
  ```
- **Postman Steps**: Click **Send**. You will receive the updated blog object back.

### 5. Delete a Blog
- **Method**: `DELETE`
- **URL**: `http://localhost:3005/api/blogs/:id` (Replace `:id` with the blog ID to delete)
- **Postman Steps**: Select `DELETE`, paste the URL, and click **Send**. You will receive a success message `{"message": "Blog post deleted successfully"}`.

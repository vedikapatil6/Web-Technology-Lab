# Express.js Blog REST API

A simple REST API for managing blog posts, built with Node.js and Express.js. It includes a responsive frontend UI (HTML/CSS/JS) to interact with the APIs.

## Features
- **Express Server**: RESTful endpoints for CRUD operations.
- **In-Memory Storage**: Uses a JavaScript array to store blog data (resets on restart).
- **Simple UI**: Clean, light-themed frontend utilizing a 3-color palette (White, Deep Blue, Dark Charcoal).
- **CORS Enabled**: Cross-Origin Resource Sharing is configured to allow frontend communication.

---

## How to Run This Project

### Prerequisites
Make sure you have Node.js installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).

### Installation
1. Open your terminal or command prompt.
2. Navigate to the project directory:
   ```bash
   cd "d:\SEM-6\WT\LAB EXAM\34"
   ```
3. Install the dependencies (`express` and `cors`):
   ```bash
   npm install
   ```

### Starting the Server
1. Run the following command:
   ```bash
   node server.js
   ```
2. You should see a message in the console: `Server is running on http://localhost:3005`.
3. Open your browser and navigate to `http://localhost:3005` to view the UI.

---

## API Endpoints & Testing with Postman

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

---

## Design System

The simple UI uses the following core color scheme:
- **Background**: White / Off-white (`#f8fafc`, `#ffffff`)
- **Primary Accent**: Deep Blue (`#2563eb`)
- **Text**: Dark Charcoal (`#1e293b`)

See `CODE_EXPLANATION.md` for a technical dive into how the backend and frontend were built!

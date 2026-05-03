# Q7 - VIT Results Application (React + PHP + MySQL)

A full-stack application built to calculate and store the semester results for VIT students based on their MSE (30%) and ESE (70%) marks.

## Project Structure
- **frontend/**: A Vite + React application.
- **backend/**: PHP API endpoints and MySQL setup scripts.

## Requirements
- Node.js (for React frontend)
- XAMPP (for PHP & MySQL backend)

## How to run this project

### 1. Setup XAMPP Backend
1. Start your XAMPP Control Panel and turn on **Apache** and **MySQL**.
2. Copy the entire `q7` folder and paste it into your XAMPP `htdocs` directory (e.g., `C:\xampp\htdocs\`). Ensure the folder name remains exactly `q7`.
3. Open your browser and navigate to:
   `http://localhost/q7/backend/setup.php`
   This will automatically create the `vit_results` database and table for you.

### 2. Start Frontend
1. Open a new terminal and navigate to the `q7/frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (usually `http://localhost:5173`) in your browser to view and use the React app. The React app is already configured to securely communicate with the XAMPP Apache server.

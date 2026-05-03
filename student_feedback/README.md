# Q8 - Student Feedback Form (React)

A React-based Student Feedback Form that captures and displays user feedback about courses/sessions.

## Features Implemented
1. **Feedback Form with Validation**: Ensures all fields (Name, Course, Rating, Comments) are filled before submission.
2. **Controlled Components**: Uses the `useState()` hook to manage form inputs precisely.
3. **DOM Access with `useRef()`**: Uses `useRef()` to automatically focus the "Name" input field when the application loads, and after every successful form submission.
4. **Rendering Lists with Keys**: The submitted feedbacks are mapped into UI elements using a unique `id` (timestamp) as the `key` prop.
5. **Display Submitted Feedback**: Real-time rendering of all submitted feedbacks below the form.

## Requirements
- Node.js installed on your computer.

## How to run this project

1. Open your terminal and navigate to the `q8` directory.
2. Install the necessary Node packages by running:
   ```bash
   npm install
   ```
3. Start the Vite development server by running:
   ```bash
   npm run dev
   ```
4. Open the provided localhost URL (usually `http://localhost:5173`) in your web browser.

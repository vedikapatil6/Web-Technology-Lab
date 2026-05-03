# Detailed Code Explanation — Q7

This document details the structure and implementation of the React + PHP + MySQL stack for the VIT Result Calculator.

## Frontend (React)

### State Management (`App.jsx`)
- The `App` component serves as the parent and manages the application state using the `useState()` hook. 
- It stores an object `formData` containing the student's name, course, and individual MSE/ESE marks for four subjects.
- When the form is submitted, it prevents the default refresh, makes an asynchronous POST request to the PHP backend (`api.php`), and upon success, sets the `submittedData` state.
- When `submittedData` is truthy, the UI dynamically switches from the input form to the results display.

### Data Passing (Props)
- As per the requirements, the `App` component passes data to the `Student` child component using props: `<Student name={...} course={...} marks={...} />`.

### Component Composition
- **`Student.jsx`**: Receives `name`, `course`, and `marks`. It displays the basic student details and then encapsulates the `Result` component, passing down the `marks` prop.
- **`Result.jsx`**: Receives the `marks` prop. It calculates the sum of the MSE (out of 30) and ESE (out of 70) for each of the four subjects to get the total out of 100 per subject.
- It dynamically calculates the total percentage and evaluates the Pass/Fail status. A student is marked "Pass" only if they score at least 40 in every subject and have an overall percentage of 40% or higher. The UI updates dynamically to show this result.

## Backend (PHP + MySQL)

### `setup.php`
A utility script to instantly create the database (`vit_results`) and the required table (`results`). It defines columns for the student's name, course, and all 8 mark fields (4 MSE, 4 ESE).

### `config.php`
Sets up the PDO connection to MySQL with strict error handling (`PDO::ERRMODE_EXCEPTION`).

### `api.php`
- Acts as a RESTful endpoint. It explicitly enables CORS (`Access-Control-Allow-Origin: *`) so the Vite dev server (running on a different port) can make cross-origin requests.
- It reads the JSON payload sent by the React application via `php://input`.
- It executes a prepared `INSERT` statement to safely store the incoming student marks in the database without vulnerability to SQL injection. It returns a JSON response indicating success or failure.

## Styling
The `index.css` file implements a clean, light theme utilizing a minimal color palette (White `#ffffff`, Slate Gray `#334155`, and Royal Blue `#2563eb`). No comments are present in the CSS or any code file.

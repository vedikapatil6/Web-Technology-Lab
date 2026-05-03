# Code Explanation

This document breaks down the core components of the PHP CRUD application, specifically focusing on the read, edit, and delete functionalities.

## 1. Database Connection (`db.php`)

```php
<?php
$host = "localhost";
$username = "root";
$password = "";
$database = "school_db";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
```
*   **Purpose:** Establishes a connection to the MySQL database.
*   **Mechanism:** Uses the `mysqli` (MySQL Improved) extension in Object-Oriented style. It checks if `$conn->connect_error` has any value, indicating a failed connection, and stops execution (`die()`) if true.

## 2. Displaying Records (`index.php`)

```php
require_once 'db.php';
$sql = "SELECT * FROM students";
$result = $conn->query($sql);
```
*   **Data Fetching:** We include the database connection file. We construct an SQL `SELECT` query to fetch all records from the `students` table.
*   **Execution:** `$conn->query($sql)` executes the query and stores the result set in the `$result` variable.

```php
<?php if ($result && $result->num_rows > 0): ?>
    <?php while($row = $result->fetch_assoc()): ?>
        <tr>
            <td><?php echo $row['id']; ?></td>
            <!-- Output other fields... -->
            <td class="actions">
                <a href="edit.php?id=<?php echo $row['id']; ?>" class="btn btn-edit">Edit</a>
                <a href="delete.php?id=<?php echo $row['id']; ?>" class="btn btn-delete">Delete</a>
            </td>
        </tr>
    <?php endwhile; ?>
<?php endif; ?>
```
*   **Rendering:** We check if there are rows returned (`num_rows > 0`). If so, we use a `while` loop with `fetch_assoc()` to fetch each row as an associative array.
*   **Action Links:** Notice how the IDs are passed via the URL query string (`?id=...`). This is crucial for the `edit.php` and `delete.php` pages to know *which* record to target.

## 3. Editing Records (`edit.php`)

This page handles two distinct operations: **Fetching** the existing data to populate the form, and **Updating** the database when the form is submitted.

### Fetching Data (GET Request)
```php
if (empty($id)) {
    header("Location: index.php");
    exit();
}

$sql = "SELECT * FROM students WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
```
*   **Prepared Statements:** We use `$conn->prepare()` to protect against SQL Injection. The `?` acts as a placeholder.
*   **Binding:** `bind_param("i", $id)` binds the `$id` variable to the placeholder. `"i"` signifies that the variable is an integer.

### Updating Data (POST Request)
```php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data...
    $sql = "UPDATE students SET name=?, email=?, course=? WHERE id=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssi", $name, $email, $course, $id);
    
    if ($stmt->execute()) {
        header("Location: index.php?msg=Record updated successfully");
        exit();
    }
}
```
*   **Form Submission:** When the user clicks "Update Record", the form data is sent via the `POST` method.
*   **Update Query:** An `UPDATE` SQL statement is prepared.
*   **Binding multiple parameters:** `"sssi"` means: String (name), String (email), String (course), Integer (id).
*   **Redirection:** Upon success, `header("Location: ...")` redirects the user back to the main list.

## 4. Deleting Records (`delete.php`)

```php
if (isset($_GET['id']) && !empty($_GET['id'])) {
    $id = $_GET['id'];
    
    $sql = "DELETE FROM students WHERE id=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        header("Location: index.php?msg=Record deleted successfully");
        exit();
    }
}
```
*   **Purpose:** This script does not have a user interface. It performs an action and redirects.
*   **Safety:** It retrieves the `$id` from the URL, prepares a `DELETE` query, binds the integer parameter, and executes it.
*   **Client-Side Confirmation:** In `index.php`, the delete link uses `onclick="return confirm('...');"` to prevent accidental deletions via a browser dialog.

## 5. Security Practices Implemented
*   **Prepared Statements:** Used in all `UPDATE`, `DELETE`, and parameterized `SELECT` queries to prevent SQL injection vulnerabilities.
*   **XSS Protection:** `htmlspecialchars()` is used when displaying user-input data (like names and emails) in the HTML to prevent Cross-Site Scripting.

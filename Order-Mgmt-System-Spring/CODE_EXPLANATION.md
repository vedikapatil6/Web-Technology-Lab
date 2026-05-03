# Detailed Code Explanation

This document explains the structure and key components of the Order Management System project.

## 1. Backend: Spring Boot Architecture

The backend follows the standard Spring Boot layered architecture: **Entity -> Repository -> Controller**.

### `Order.java` (Entity)
Located in `com.example.order.model`.
- **Purpose**: Represents the database table structure.
- **Annotations**: 
  - `@Entity` marks the class as a JPA entity.
  - `@Table(name = "customer_order")` explicitly names the database table.
  - `@Id` and `@GeneratedValue` define the primary key `id` with auto-increment generation.
- **Fields**: Contains fields mapped to columns: `customerName`, `productName`, `quantity`, `price`, `status`.

### `OrderRepository.java` (Repository)
Located in `com.example.order.repository`.
- **Purpose**: Provides out-of-the-box methods for database interactions (CRUD).
- **Interface**: Extends `JpaRepository<Order, Long>`. Spring Data JPA automatically provides implementation for methods like `save()`, `findAll()`, `findById()`, and `deleteById()`.

### `OrderController.java` (REST Controller)
Located in `com.example.order.controller`.
- **Purpose**: Exposes the REST API endpoints.
- **Annotations**:
  - `@RestController`: Tells Spring this class handles web requests and returns JSON.
  - `@RequestMapping("/api/orders")`: Base URL for all endpoints in this class.
  - `@CrossOrigin(origins = "*")`: Allows the frontend to make requests (useful if the frontend was hosted on a different port, though in this app they are hosted together).
- **Endpoints**:
  - `@PostMapping`: Creates a new order. Reads data from `@RequestBody`.
  - `@GetMapping`: Retrieves all orders.
  - `@GetMapping("/{id}")`: Retrieves a specific order by ID using `@PathVariable`.
  - `@PutMapping("/{id}")`: Updates an existing order.
  - `@DeleteMapping("/{id}")`: Deletes an order by ID.

### `application.properties`
Located in `src/main/resources`.
- Configures the server to run on port `8097` (`server.port=8097`).
- Configures the H2 in-memory database, setting the JDBC URL, username (`sa`), and password (`password`). It also enables the H2 console for debugging.

## 2. Frontend: HTML/CSS/JS

The frontend is served directly by Spring Boot as static content.

### `index.html`
- A standard HTML5 document containing the UI layout.
- Uses semantic tags (`<header>`, `<main>`, `<section>`).
- Contains a form (`#order-form`) for adding/updating orders and a table (`#order-table`) for displaying the list of orders.

### `style.css`
- **Light Theme**: Implements the requested clean, light UI.
- **Color Palette**: Uses CSS variables defined in `:root`:
  - Background: `#f4f7f6` (Light grayish-cyan for a soft feel).
  - Card Background: `#ffffff` (White for contrast against the background).
  - Primary Accent: `#0288d1` (Soft Blue for headers, borders, and main buttons).
- Responsive container limits maximum width and centers the content. Form elements are styled for clean focus states and interactions.

### `app.js`
- Handles the interaction with the REST APIs using the native JavaScript `fetch()` API.
- **`loadOrders()`**: Makes a `GET` request to `/api/orders` and dynamically populates the HTML table rows.
- **`handleFormSubmit()`**: Checks if there is an `orderId` in the hidden input. If yes, it sends a `PUT` request to update the order. If no, it sends a `POST` request to create a new order.
- **`editOrder(id)`**: Fetches the details of a specific order and populates the form fields, changing the form to "Update mode".
- **`deleteOrder(id)`**: Sends a `DELETE` request to remove the order after a user confirmation prompt.

## 3. Testing with Postman

To verify the REST APIs independently of the frontend, you can use Postman. Ensure the application is running (`mvn spring-boot:run`).

### Base URL
`http://localhost:8097/api/orders`

### 1. Create an Order
- **Method**: `POST`
- **URL**: `http://localhost:8097/api/orders`
- **Headers**: `Content-Type: application/json`
- **Body** (raw -> JSON):
  ```json
  {
    "customerName": "Jane Smith",
    "productName": "Wireless Mouse",
    "quantity": 2,
    "price": 25.50,
    "status": "Pending"
  }
  ```

### 2. Get All Orders
- **Method**: `GET`
- **URL**: `http://localhost:8097/api/orders`
- **Response**: A JSON array of all orders in the database.

### 3. Get Order by ID
- **Method**: `GET`
- **URL**: `http://localhost:8097/api/orders/1` *(replace 1 with the actual ID)*
- **Response**: JSON object of the specific order.

### 4. Update an Order
- **Method**: `PUT`
- **URL**: `http://localhost:8097/api/orders/1` *(replace 1 with the actual ID)*
- **Headers**: `Content-Type: application/json`
- **Body** (raw -> JSON):
  ```json
  {
    "customerName": "Jane Smith",
    "productName": "Wireless Mouse",
    "quantity": 3,
    "price": 25.50,
    "status": "Shipped"
  }
  ```

### 5. Delete an Order
- **Method**: `DELETE`
- **URL**: `http://localhost:8097/api/orders/1` *(replace 1 with the actual ID)*
- **Response**: `204 No Content` on success.

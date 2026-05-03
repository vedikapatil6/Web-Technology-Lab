# Order Management System - Spring Boot

A complete Spring Boot-based Order Management System with REST APIs for managing customer orders. It also includes a simple, light-themed frontend to interact with the API.

## Features

- **Create Order**: Add a new order with details like Customer Name, Product Name, Quantity, Price, and Status.
- **View Orders**: View a list of all existing orders.
- **Update Order**: Edit any existing order details.
- **Delete Order**: Remove an order from the database.
- **Simple UI**: Clean, responsive frontend using a 3-color light theme (White, Light Grayish Cyan, Soft Blue).

## Tech Stack

- **Backend**: Java 17, Spring Boot, Spring Data JPA
- **Database**: H2 In-Memory Database (No installation required)
- **Frontend**: HTML5, CSS3 (Vanilla CSS), JavaScript (Vanilla JS Fetch API)
- **Build Tool**: Maven

## How to Run This Project

### Prerequisites
- Java 17 or higher installed on your machine.
- Maven installed (or you can use the embedded Maven wrapper if you have one, but here we assume Maven is installed).

### Steps to Run

1. **Open Terminal**: Navigate to the root directory of the project (where `pom.xml` is located).
2. **Build and Run the Application**:
   Run the following command:
   ```bash
   mvn spring-boot:run
   ```
   *Note: If you don't have maven in your PATH, but you use an IDE like IntelliJ or Eclipse, simply open the project and run `OrderManagementApplication.java`.*

3. **Access the Application**:
   - The server is configured to run on port **8097**.
   - Open your web browser and go to: [http://localhost:8097](http://localhost:8097)
   - You will see the UI where you can test out adding, editing, and deleting orders.

### Testing REST APIs with Postman

If you want to test the REST APIs directly, you can use Postman. Ensure the application is running on port 8097.

**Base URL**: `http://localhost:8097/api/orders`

#### 1. POST (Create) an Order
- **Method**: `POST`
- **URL**: `http://localhost:8097/api/orders`
- **Headers**: `Content-Type: application/json`
- **Body** (Select `raw` and `JSON`):
  ```json
  {
    "customerName": "John Doe",
    "productName": "Laptop",
    "quantity": 1,
    "price": 1200.50,
    "status": "Pending"
  }
  ```

#### 2. GET All Orders
- **Method**: `GET`
- **URL**: `http://localhost:8097/api/orders`

#### 3. GET Order by ID
- **Method**: `GET`
- **URL**: `http://localhost:8097/api/orders/1`

#### 4. PUT (Update) an Order
- **Method**: `PUT`
- **URL**: `http://localhost:8097/api/orders/1` (Replace `1` with the target order ID)
- **Headers**: `Content-Type: application/json`
- **Body** (Select `raw` and `JSON`):
  ```json
  {
    "customerName": "John Doe",
    "productName": "Laptop Pro",
    "quantity": 2,
    "price": 2400.00,
    "status": "Shipped"
  }
  ```

#### 5. DELETE an Order
- **Method**: `DELETE`
- **URL**: `http://localhost:8097/api/orders/1` (Replace `1` with the target order ID)

### Database Console
You can access the H2 in-memory database console at:
[http://localhost:8097/h2-console](http://localhost:8097/h2-console)
- **JDBC URL**: `jdbc:h2:mem:orderdb`
- **Username**: `sa`
- **Password**: `password`

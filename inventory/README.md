# Q9 - Product Inventory Management System (Spring Boot + MongoDB)

A Spring Boot-based application that stores and manages product details using MongoDB. It implements Spring Security for Basic Authentication and provides RESTful APIs for complete CRUD operations.

## Features Implemented
1. **MongoDB Connection**: Configured via `application.properties` to connect to a local `inventory` database.
2. **Document Class**: The `Product.java` class is annotated with `@Document(collection = "products")`.
3. **MongoRepository**: The `ProductRepository.java` interface extends `MongoRepository`.
4. **Spring Security**: Integrated `spring-boot-starter-security` to protect API endpoints.
5. **Basic Authentication**: Hardcoded in-memory credentials (`admin` / `admin123`) are used to access the REST APIs.
6. **CRUD Operations**: The `ProductController` exposes standard GET, POST, PUT, and DELETE mappings.
7. **Simple UI**: Added a lightweight HTML/JS frontend located in `src/main/resources/static` which interacts directly with the secured APIs using the `fetch` API.

## Requirements
- Java 17
- Maven
- MongoDB running locally on default port `27017`.

## How to run this project

### 1. Ensure MongoDB is Running
Start your local MongoDB instance. The application expects it to be available at `mongodb://localhost:27017/inventory`.

### 2. Start the Spring Boot Application
1. Open a terminal and navigate to the `q9` folder.
2. Run the application using the Maven wrapper or your local Maven installation:
   ```bash
   mvn spring-boot:run
   ```
3. The server will start on `http://localhost:8080`.

### 3. Test the Application
- **Using the Web UI**: Open your browser and navigate to `http://localhost:8080`. You will see the simple light-themed UI. The JavaScript automatically injects the required Basic Auth headers when communicating with the backend.
- **Using Postman**: 
  - URL: `http://localhost:8080/api/products`
  - Authorization: Go to the "Authorization" tab, select "Basic Auth", and enter `admin` as the Username and `admin123` as the Password.
  - Body (for POST/PUT): Select `raw` -> `JSON`.
    ```json
    {
      "name": "Laptop",
      "category": "Electronics",
      "price": 999.99,
      "quantity": 10
    }
    ```

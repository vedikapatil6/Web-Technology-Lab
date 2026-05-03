# Detailed Code Explanation — Q9

This document details the architecture and implementation of the Spring Boot Product Inventory System.

## 1. MongoDB Configuration
The MongoDB connection is configured purely through `application.properties` using the `spring.data.mongodb.uri` key. Spring Boot automatically auto-configures the `MongoClient` and connects to the specified database (`inventory`).

## 2. Document Class & Repository
- **`Product.java`**: Marked with `@Document(collection = "products")`, this class maps directly to a MongoDB collection. It uses `@Id` on the `id` field (which resolves to a `String` representing the Mongo ObjectId). It contains standard fields like `name`, `category`, `price`, and `quantity`.
- **`ProductRepository.java`**: A standard interface extending `MongoRepository<Product, String>`. Spring Data MongoDB provides all the underlying implementations for `.findAll()`, `.save()`, `.findById()`, and `.deleteById()` automatically at runtime.

## 3. Spring Security & Basic Authentication
- Security is configured in **`SecurityConfig.java`**.
- Cross-Site Request Forgery (CSRF) is disabled to simplify REST API testing via Postman or the frontend.
- `requestMatchers` is used to publicly expose the static assets (`/`, `index.html`, `style.css`, `app.js`).
- `anyRequest().authenticated()` guarantees that the `/api/products` endpoints are protected.
- `httpBasic(Customizer.withDefaults())` enables standard Basic Authentication. The actual username (`admin`) and password (`admin123`) are securely stored in `application.properties`.

## 4. REST Controller (CRUD Operations)
**`ProductController.java`** is annotated with `@RestController` and mapped to `/api/products`.
- **Create**: A `@PostMapping` accepts a `@RequestBody` containing the JSON payload and saves it. Returns HTTP 201 Created.
- **Read**: A `@GetMapping` fetches all products. Another `@GetMapping("/{id}")` fetches a specific product wrapped in a `ResponseEntity` handling HTTP 404 Not Found if the product doesn't exist.
- **Update**: A `@PutMapping("/{id}")` looks up the product, applies the modified fields from the payload, and re-saves it to MongoDB.
- **Delete**: A `@DeleteMapping("/{id}")` invokes the repository delete operation.

## 5. UI Integration
The static HTML UI is served directly by the embedded Tomcat server from `src/main/resources/static`. To satisfy the security requirements, the `app.js` file manually constructs a Basic Auth header using `btoa('admin:admin123')` and attaches it to every `fetch` request made to the `/api/products` endpoints. No comments are present in the source files.

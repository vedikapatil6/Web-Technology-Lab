# Code Explanation: Spring Boot Online Book Store

This document explains the architecture and logic of the Online Book Store application. As per the requirements, there are no comments in the actual source code files.

## 1. Project Architecture
The project follows the standard Spring Boot MVC (Model-View-Controller) architecture:
- **Model**: JPA Entities (`User`, `Book`) representing database tables.
- **View**: Thymeleaf templates (`home.html`, `login.html`, etc.) for rendering HTML dynamically.
- **Controller**: `WebController.java` to handle HTTP requests, process data, and return the correct view.

## 2. Configuration (`pom.xml` & `application.properties`)
- **`pom.xml`**: Defines the project dependencies. We use `spring-boot-starter-web` for MVC, `spring-boot-starter-data-jpa` for database interactions, `spring-boot-starter-thymeleaf` for the frontend templates, and `mysql-connector-j` as the database driver.
- **`application.properties`**: Connects to the `bookstore_db` MySQL database. `spring.jpa.hibernate.ddl-auto=update` tells Hibernate to automatically update the database schema if the entity classes change.

## 3. Models / Entities
- **`User.java`**: Annotated with `@Entity`. Represents the `user` table. Contains `id` (auto-generated primary key), `username`, `email`, and `password`.
- **`Book.java`**: Annotated with `@Entity`. Represents the `book` table. Contains `id`, `title`, `author`, `description`, and `price`.

## 4. Repositories
- **`UserRepository.java`** & **`BookRepository.java`**: Interfaces extending `JpaRepository`. Spring Data JPA automatically provides implementations for basic CRUD operations (save, findAll, findById, etc.).
- `UserRepository` includes a custom method `Optional<User> findByUsername(String username)` which Spring automatically implements based on the method name.

## 5. Controller (`WebController.java`)
- **Routing**: Methods are mapped to specific URLs using `@GetMapping` (for viewing pages) and `@PostMapping` (for submitting forms).
- **Home (`/`)**: Simply returns the `"home"` view.
- **Registration (`/register`)**:
  - GET method shows the form.
  - POST method takes form parameters using `@RequestParam`. It checks if the username exists using the `UserRepository`. If not, it creates a new `User` object and saves it via `userRepository.save()`.
- **Login (`/login`)**:
  - POST method checks the database for the user. If the user is found and the password matches, it saves the `User` object into the `HttpSession` (e.g., `session.setAttribute("loggedInUser", user)`). This acts as our session management.
- **Catalog (`/catalog`)**:
  - Checks if `loggedInUser` exists in the session. If not, redirects to the login page to enforce authentication.
  - Fetches all books using `bookRepository.findAll()` and adds them to the `Model` so Thymeleaf can render them.

## 6. Frontend (Thymeleaf & CSS)
- **Thymeleaf**: Uses `xmlns:th="http://www.thymeleaf.org"` namespace.
  - `@Url` syntax (e.g., `th:href="@{/login}"`) is used for context-aware routing.
  - `${variable}` syntax is used to access model attributes.
  - `th:if` handles conditional rendering (like showing error messages only if they exist).
  - `th:each="book : ${books}"` is used in `catalog.html` to loop over the list of books fetched from the database and generate a card for each.
- **`style.css`**: Defines a responsive layout using CSS Flexbox and Grid (`grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`). It uses a clean light theme with a primary blue accent color (`#4a90e2`) for a modern aesthetic.

# Online Book Store (Spring Boot)

A responsive, light-themed web application for an Online Book Store built using Spring Boot, Thymeleaf, and MySQL.

## Features
- **Home Page**: A welcoming landing page.
- **User Registration**: Register a new user account safely into the database.
- **Login Page**: Authenticate users using session management.
- **Catalog Page**: A protected page (requires login) that displays books fetched dynamically from the database.
- **Clean UI**: A responsive, light theme utilizing a minimal 3-color palette (Light Blue accent, Dark Gray text, White/Light Gray background).

## Prerequisites
- Java Development Kit (JDK) 17 or higher.
- Apache Maven (or you can use an IDE like IntelliJ / Eclipse).
- MySQL Server.

## How to Run This Project

1. **Database Setup**
   - Open your MySQL client (like phpMyAdmin or MySQL Workbench).
   - Create a database named `bookstore_db` or simply execute the provided `db.sql` file.
   - The `db.sql` file creates the required `user` and `book` tables, and also inserts some sample books for the catalog.

2. **Configure Database Connection**
   - Open `src/main/resources/application.properties`.
   - By default, it uses `root` with no password. If your local MySQL setup requires a password, update `spring.datasource.password=` with your actual password.

3. **Run the Application**
   - Open a terminal/command prompt in the `OnlineBookStore(Spring)` directory.
   - Run the application using Maven:
     ```bash
     mvn spring-boot:run
     ```
   - Alternatively, open the project in your IDE (IntelliJ, Eclipse, VS Code) and run `BookstoreApplication.java`.

4. **Access the Website**
   - Open your web browser and navigate to: `http://localhost:8080/`
   - You will see the Home Page.

## Usage
- Click **Register** to create an account.
- Click **Login** using the credentials you just created.
- Upon successful login, you will be redirected to the **Catalog** where you can see the books loaded directly from your MySQL database.

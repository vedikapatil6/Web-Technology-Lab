# Secure Password Storage App

This is a Spring Boot application demonstrating secure password storage using the BCrypt hashing algorithm. It features a simple REST API, an in-memory database (H2), and a minimalist, light-themed HTML frontend to interact with the API.

## Features

*   **Secure Password Storage:** Uses `BCryptPasswordEncoder` to securely hash passwords before storing them in the database.
*   **User Registration:** Allows users to create a new account. Duplicate usernames are prevented.
*   **User Authentication:** Allows registered users to log in securely.
*   **In-Memory Database:** Uses H2 database for easy setup and testing without external database dependencies.
*   **Light-Themed UI:** A simple, modern frontend using HTML, CSS, and Vanilla JavaScript with a clean 3-color palette.

## Prerequisites

*   **Java Development Kit (JDK):** Version 17 or higher.
*   **Maven:** For building and running the project.

## How to Run This Project

Follow these steps to run the application locally:

1.  **Open a Terminal:** Navigate to the root directory of this project (where the `pom.xml` file is located).
2.  **Run the Maven Command:**
    Execute the following command to start the Spring Boot application:
    ```bash
    mvn spring-boot:run
    ```
3.  **Wait for Startup:** You should see console output indicating that Spring Boot has started successfully (look for "Started SecureSpringApplication").
4.  **Access the Application:** Open your web browser and go to:
    ```
    http://localhost:8087
    ```
5.  **Test the Application:**
    *   Click on the **Register** tab, enter a username and password, and click the Register button.
    *   Once registered, switch to the **Login** tab and enter the same credentials to authenticate.
6.  **Access the Database (Optional):**
    You can view the H2 database console to see how the passwords are encrypted.
    *   Go to: `http://localhost:8087/h2-console`
    *   **JDBC URL:** `jdbc:h2:mem:testdb`
    *   **User Name:** `sa`
    *   **Password:** *(leave blank)*
    *   Click "Connect" and run `SELECT * FROM users;` to view the stored data.

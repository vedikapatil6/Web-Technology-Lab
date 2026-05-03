# Detailed Code Explanation

This document explains the key components of the Secure Spring Boot Application and how password encryption is implemented.

## 1. Password Encryption Configuration (`SecurityConfig.java`)

```java
@Configuration
public class SecurityConfig {
    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```
*   **`@Configuration`**: Tells Spring that this class contains bean definitions.
*   **`BCryptPasswordEncoder`**: This is a powerful, standard algorithm for securely hashing passwords. It automatically handles "salting" (adding random data to the hash) to protect against rainbow table attacks. By defining it as a `@Bean`, we can inject it anywhere in our application.

## 2. The User Model (`User.java`)

```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password;
    // ... getters and setters
}
```
*   This is a standard JPA Entity. The `password` field here will store the *encrypted hash*, not the plain-text password. 

## 3. The Authentication Controller (`AuthController.java`)

This is where the core logic resides.

### Registration Process

```java
@PostMapping("/register")
public ResponseEntity<Map<String, String>> register(@RequestBody User user) {
    // ... check if user exists ...

    // Encrypt the password using BCrypt
    String encodedPassword = passwordEncoder.encode(user.getPassword());
    
    // Save the user with the encoded password
    User newUser = new User(user.getUsername(), encodedPassword);
    userRepository.save(newUser);
    // ...
}
```
*   When a user registers, we take the plain-text password from the request.
*   We call `passwordEncoder.encode()`. This applies the BCrypt hashing algorithm.
*   We then save the resulting hash (which looks like a long string of random characters) into the database.

## 4. The Login and Verification Process (`AuthController.java`)

```java
@PostMapping("/login")
public ResponseEntity<Map<String, String>> login(@RequestBody User loginRequest) {
    Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsername());

    if (userOptional.isPresent()) {
        User storedUser = userOptional.get();

        // Verify the password
        boolean isPasswordMatch = passwordEncoder.matches(loginRequest.getPassword(), storedUser.getPassword());

        if (isPasswordMatch) {
            // Authentication successful
        }
    }
    // ...
}
```
*   During login, we retrieve the user from the database.
*   **Crucial Step:** We DO NOT decrypt the stored password (hashes are one-way functions and cannot be decrypted). Instead, we use `passwordEncoder.matches(rawPassword, encodedPassword)`.
*   This method takes the plain-text password provided by the user during login, applies the same BCrypt algorithm and salt used originally, and checks if the resulting hash matches the hash stored in the database.

## 5. Database Setup (`application.properties`)

```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.jpa.hibernate.ddl-auto=update
```
*   We use H2 (`jdbc:h2:mem:testdb`), which is an in-memory database. Data is lost when the application restarts, making it perfect for quick demonstrations.

## 6. Frontend (`index.html`)

*   The frontend is a single HTML file containing CSS and JavaScript.
*   It uses `fetch()` to send asynchronous POST requests to our REST API (`/api/auth/register` and `/api/auth/login`).
*   It dynamically updates the UI based on the JSON response from the server, displaying success or error messages.

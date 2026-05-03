# Secure Login Tracker - Spring Boot

This project demonstrates a secure login flow using Spring Boot and Spring Security with:

- Failed login attempt tracking
- Temporary account lock after multiple failures
- Automatic unlock after a configured duration
- User-friendly error messages
- Simple light-theme UI (minimal color palette)

## Features Implemented

1. **Spring Security authentication configured**
    - Form-based authentication with custom login page
    - BCrypt password encoding
    - Protected `/home` endpoint

2. **Failed login attempts tracking**
    - Per-user failed attempt counter maintained in memory
    - Counter incremented on each invalid login

3. **Account lock after several failed attempts**
    - If failed attempts reach configured threshold (`3` by default), account is locked

4. **Appropriate error messages**
    - Invalid credentials
    - Remaining attempts
    - Account locked with remaining lock time

5. **Account unlock after specific time**
    - Locked accounts are automatically unlocked after configured lock duration (`1 minute` by default)

## Tech Stack

- Java 17
- Spring Boot 3
- Spring Security
- Thymeleaf
- Maven

## Default Demo Users

- `vaibhav / password123`
- `student / student@123`

## Project Structure

```text
src/main/java/com/example/securelogintracker/
  config/
    SecurityConfig.java
  controller/
    AuthController.java
  model/
    AppUser.java
  security/
    LoginFailureHandler.java
    LoginSuccessHandler.java
  service/
    CustomUserDetailsService.java
    UserAccountService.java
  SecureLoginTrackerApplication.java

src/main/resources/
  templates/
    login.html
    home.html
  static/css/
    style.css
  application.properties
```

## How To Run This Project

### Prerequisites

- Java 17 installed
- Maven installed (or use your IDE Maven support)

### Steps

1. Open terminal in project root:
   ```bash
   d:\SEM-6\WT\LAB EXAM\33
   ```

2. Build the project:
   ```bash
   mvn clean package
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

4. Open browser:
   - [http://localhost:8080/login](http://localhost:8080/login)

5. Test lock behavior:
    - Enter wrong password 3 times for a valid user.
    - Account will be locked.
    - Wait 1 minute (default) and try again.

## Configurable Properties

In `src/main/resources/application.properties`:

```properties
security.login.max-failed-attempts=3
security.login.lock-duration-minutes=1
```

You can change these values to tune security behavior.

## Notes

- This demo uses in-memory user storage and in-memory lock tracking.
- For production:
    - Store users in a database
    - Persist failed attempts and lock timestamps
    - Add audit logs and monitoring

## Additional Documentation

Detailed code-level explanation is available in:

- `CODE_EXPLANATION.md`

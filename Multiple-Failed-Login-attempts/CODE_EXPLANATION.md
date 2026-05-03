# Detailed Code Explanation

This document explains how each major component works and how the login protection flow is implemented.

## 1) Application Entry Point

File: `SecureLoginTrackerApplication.java`

- Standard Spring Boot bootstrap class.
- Starts embedded server and initializes all beans.

## 2) Security Configuration

File: `config/SecurityConfig.java`

Responsibilities:

- Enables Spring Security.
- Defines URL access rules:
    - Public: `/login`, `/css/**`
    - Auth required: everything else
- Configures custom login page (`/login`).
- Wires custom handlers:
    - `LoginSuccessHandler`
    - `LoginFailureHandler`
- Configures logout redirect to `/login?logout`.
- Registers `DaoAuthenticationProvider` with:
    - `CustomUserDetailsService`
    - BCrypt `PasswordEncoder`

Why this matters:

- Spring Security handles core authentication.
- Custom handlers let us inject custom business logic for failed attempts and messaging.

## 3) User Model

File: `model/AppUser.java`

Simple POJO storing:

- `username`
- `encodedPassword`
- `failedAttempts`
- `accountLocked`
- `lockTime`

Why this matters:

- We need lock metadata (`failedAttempts`, `lockTime`) in addition to username/password.

## 4) Account State + Failed Attempt Tracking

File: `service/UserAccountService.java`

This is the core business service for lock/unlock logic.

### Internal Storage

- Uses `ConcurrentHashMap<String, AppUser>` for thread-safe in-memory user/account state.
- Seeds demo users in constructor.

### Configurable Security Values

Injected from `application.properties`:

- `maxFailedAttempts`
- `lockDurationMinutes`

### Main Methods

1. `recordFailedAttempt(username)`
    - Increments failed count for valid users.
    - Locks account and stores `lockTime` when threshold reached.

2. `resetFailedAttempts(username)`
    - Called after successful login.
    - Clears failed counter and lock metadata.

3. `isUserLocked(username)`
    - Returns lock status.
    - Also auto-unlocks if lock duration is over.

4. `getRemainingLockSeconds(username)`
    - Computes seconds left until unlock.

5. `getRemainingAttempts(username)`
    - Returns how many attempts are left before lock.

Why this matters:

- Centralizes all account protection logic in one service.

## 5) UserDetails Loading + Lock Enforcement

File: `service/CustomUserDetailsService.java`

Flow:

1. Find user in `UserAccountService`.
2. If user does not exist -> `UsernameNotFoundException`.
3. If user is locked -> throw `LockedException` with remaining time.
4. Otherwise return Spring Security `UserDetails`.

Why this matters:

- Integrates custom lock state into Spring authentication pipeline.

## 6) Authentication Failure Handling

File: `security/LoginFailureHandler.java`

Triggered on failed authentication.

Flow:

1. Reads submitted `username` from request.
2. Calls `recordFailedAttempt(username)`.
3. Builds clear error message based on condition:
    - Locked already
    - Just locked due to max attempts
    - Invalid credentials with remaining attempts
    - Unknown username
4. Redirects back to login with `errorMessage` query parameter.

Why this matters:

- Handles requirement of user-friendly feedback plus failed-attempt tracking.

## 7) Authentication Success Handling

File: `security/LoginSuccessHandler.java`

Triggered on successful authentication.

Flow:

1. Resets failed attempt count and lock info for that user.
2. Redirects to `/home`.

Why this matters:

- Prevents old failed attempts from causing unnecessary locks after a valid login.

## 8) MVC Controller

File: `controller/AuthController.java`

Endpoints:

- `GET /login`
    - Shows login template.
    - Adds error/info messages to model if present.

- `GET /home`
    - Protected page.
    - Displays authenticated username.

Why this matters:

- Connects templates and user-facing messages.

## 9) Frontend UI

Files:

- `templates/login.html`
- `templates/home.html`
- `static/css/style.css`

Design requirements satisfied:

- Light theme
- Very small palette (mostly neutral + one primary color)
- Clean card layout
- Clear status/error text and demo credential visibility

## 10) Configuration

File: `application.properties`

Important custom properties:

- `security.login.max-failed-attempts`
- `security.login.lock-duration-minutes`

You can easily change lock behavior without code changes.

## End-to-End Authentication Scenarios

### Scenario A: Valid login

1. User enters correct credentials.
2. Spring authenticates.
3. Success handler resets counters.
4. User redirected to `/home`.

### Scenario B: Invalid password

1. User enters wrong password.
2. Failure handler increments failed attempts.
3. Login page shows remaining attempts.

### Scenario C: Account lock

1. Failed attempts reach threshold.
2. Account marked locked with lock timestamp.
3. Further attempts show lock message with remaining time.

### Scenario D: Auto unlock

1. Lock duration expires.
2. On next check, account auto-unlocks and counters reset.
3. User can log in again.

## Limitations and Production Recommendations

Current implementation is for educational/demo use:

- Lock state is in memory (resets when app restarts).
- No database persistence.
- No distributed cache for multiple app instances.

For production:

- Persist users and lock metadata in DB.
- Add audit logs for suspicious login activity.
- Consider IP/device-based throttling in addition to account-level lock.

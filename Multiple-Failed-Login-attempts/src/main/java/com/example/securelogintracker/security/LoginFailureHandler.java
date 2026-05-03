package com.example.securelogintracker.security;

import com.example.securelogintracker.service.UserAccountService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriUtils;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Component
public class LoginFailureHandler implements AuthenticationFailureHandler {

    private final UserAccountService userAccountService;

    public LoginFailureHandler(UserAccountService userAccountService) {
        this.userAccountService = userAccountService;
    }

    @Override
    public void onAuthenticationFailure(HttpServletRequest request,
                                        HttpServletResponse response,
                                        AuthenticationException exception) throws IOException, ServletException {
        String username = request.getParameter("username");
        if (username != null && !username.isBlank()) {
            userAccountService.recordFailedAttempt(username);
        }

        String message;
        if (exception instanceof LockedException) {
            long seconds = userAccountService.getRemainingLockSeconds(username);
            message = "Account locked. Try again in " + seconds + " seconds.";
        } else if (username != null && userAccountService.isUserLocked(username)) {
            long seconds = userAccountService.getRemainingLockSeconds(username);
            message = "Too many failed attempts. Account locked for " + seconds + " seconds.";
        } else if (username != null && userAccountService.findByUsername(username).isPresent()) {
            int remaining = userAccountService.getRemainingAttempts(username);
            message = "Invalid credentials. Remaining attempts: " + remaining + ".";
        } else {
            message = "Invalid username or password.";
        }

        response.sendRedirect("/login?errorMessage=" + UriUtils.encode(message, StandardCharsets.UTF_8));
    }
}

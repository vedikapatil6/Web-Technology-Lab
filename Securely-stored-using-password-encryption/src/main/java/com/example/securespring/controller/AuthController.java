package com.example.securespring.controller;

import com.example.securespring.model.User;
import com.example.securespring.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody User user) {
        Map<String, String> response = new HashMap<>();

        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            response.put("message", "Username already exists.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        // 1. Configure password encoder (done in SecurityConfig)
        // 2. Store encrypted passwords in database
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        
        User newUser = new User(user.getUsername(), encodedPassword);
        userRepository.save(newUser);

        response.put("message", "User registered successfully!");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody User loginRequest) {
        Map<String, String> response = new HashMap<>();

        Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsername());

        // 3. Authenticate users with encrypted passwords
        if (userOptional.isPresent()) {
            User storedUser = userOptional.get();

            // 4. Verify password validation during login
            boolean isPasswordMatch = passwordEncoder.matches(loginRequest.getPassword(), storedUser.getPassword());

            if (isPasswordMatch) {
                // 5. Display authentication results
                response.put("message", "Login successful! Welcome " + storedUser.getUsername());
                return ResponseEntity.ok(response);
            }
        }

        response.put("message", "Invalid username or password.");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
    }
}

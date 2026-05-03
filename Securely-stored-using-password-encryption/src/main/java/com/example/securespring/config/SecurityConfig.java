package com.example.securespring.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class SecurityConfig {

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        // BCryptPasswordEncoder is the recommended way to securely hash passwords.
        return new BCryptPasswordEncoder();
    }
}

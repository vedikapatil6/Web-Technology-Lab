package com.example.securelogintracker.service;

import com.example.securelogintracker.model.AppUser;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserAccountService userAccountService;

    public CustomUserDetailsService(UserAccountService userAccountService) {
        this.userAccountService = userAccountService;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AppUser appUser = userAccountService.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Invalid username or password."));

        if (userAccountService.isUserLocked(username)) {
            long remainingSeconds = userAccountService.getRemainingLockSeconds(username);
            throw new LockedException("Your account is locked. Try again in " + remainingSeconds + " seconds.");
        }

        return User.withUsername(appUser.getUsername())
                .password(appUser.getEncodedPassword())
                .roles("USER")
                .build();
    }
}

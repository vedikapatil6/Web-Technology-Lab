package com.example.securelogintracker.service;

import com.example.securelogintracker.model.AppUser;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserAccountService {

    private final Map<String, AppUser> users = new ConcurrentHashMap<>();
    private final int maxFailedAttempts;
    private final long lockDurationMinutes;

    public UserAccountService(
            @Value("${security.login.max-failed-attempts:3}") int maxFailedAttempts,
            @Value("${security.login.lock-duration-minutes:1}") long lockDurationMinutes,
            PasswordEncoder passwordEncoder
    ) {
        this.maxFailedAttempts = maxFailedAttempts;
        this.lockDurationMinutes = lockDurationMinutes;

        users.put("vaibhav", new AppUser("vaibhav", passwordEncoder.encode("password123")));
        users.put("student", new AppUser("student", passwordEncoder.encode("student@123")));
    }

    public Optional<AppUser> findByUsername(String username) {
        return Optional.ofNullable(users.get(username));
    }

    public void recordFailedAttempt(String username) {
        AppUser user = users.get(username);
        if (user == null) {
            return;
        }
        if (isLockExpired(user)) {
            unlockAccount(user);
        }
        if (user.isAccountLocked()) {
            return;
        }

        user.setFailedAttempts(user.getFailedAttempts() + 1);
        if (user.getFailedAttempts() >= maxFailedAttempts) {
            user.setAccountLocked(true);
            user.setLockTime(LocalDateTime.now());
        }
    }

    public void resetFailedAttempts(String username) {
        AppUser user = users.get(username);
        if (user == null) {
            return;
        }
        user.setFailedAttempts(0);
        user.setAccountLocked(false);
        user.setLockTime(null);
    }

    public boolean isUserLocked(String username) {
        AppUser user = users.get(username);
        if (user == null) {
            return false;
        }
        if (isLockExpired(user)) {
            unlockAccount(user);
            return false;
        }
        return user.isAccountLocked();
    }

    public long getRemainingLockSeconds(String username) {
        AppUser user = users.get(username);
        if (user == null || user.getLockTime() == null || !user.isAccountLocked()) {
            return 0;
        }
        LocalDateTime unlockAt = user.getLockTime().plusMinutes(lockDurationMinutes);
        long seconds = Duration.between(LocalDateTime.now(), unlockAt).getSeconds();
        return Math.max(seconds, 0);
    }

    public int getMaxFailedAttempts() {
        return maxFailedAttempts;
    }

    public int getRemainingAttempts(String username) {
        AppUser user = users.get(username);
        if (user == null) {
            return maxFailedAttempts;
        }
        return Math.max(maxFailedAttempts - user.getFailedAttempts(), 0);
    }

    private boolean isLockExpired(AppUser user) {
        if (!user.isAccountLocked() || user.getLockTime() == null) {
            return false;
        }
        return LocalDateTime.now().isAfter(user.getLockTime().plusMinutes(lockDurationMinutes));
    }

    private void unlockAccount(AppUser user) {
        user.setAccountLocked(false);
        user.setFailedAttempts(0);
        user.setLockTime(null);
    }
}

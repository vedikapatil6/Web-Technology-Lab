package com.example.securelogintracker.model;

import java.time.LocalDateTime;

public class AppUser {
    private final String username;
    private String encodedPassword;
    private int failedAttempts;
    private boolean accountLocked;
    private LocalDateTime lockTime;

    public AppUser(String username, String encodedPassword) {
        this.username = username;
        this.encodedPassword = encodedPassword;
        this.failedAttempts = 0;
        this.accountLocked = false;
    }

    public String getUsername() {
        return username;
    }

    public String getEncodedPassword() {
        return encodedPassword;
    }

    public void setEncodedPassword(String encodedPassword) {
        this.encodedPassword = encodedPassword;
    }

    public int getFailedAttempts() {
        return failedAttempts;
    }

    public void setFailedAttempts(int failedAttempts) {
        this.failedAttempts = failedAttempts;
    }

    public boolean isAccountLocked() {
        return accountLocked;
    }

    public void setAccountLocked(boolean accountLocked) {
        this.accountLocked = accountLocked;
    }

    public LocalDateTime getLockTime() {
        return lockTime;
    }

    public void setLockTime(LocalDateTime lockTime) {
        this.lockTime = lockTime;
    }
}

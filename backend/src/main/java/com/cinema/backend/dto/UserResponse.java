
package com.cinema.backend.dto;

public class UserResponse {

    private Long userId;
    private String fullName;
    private String email;

    public UserResponse(Long userId, String fullName, String email) {
        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }
}

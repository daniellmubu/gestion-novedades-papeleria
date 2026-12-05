package com.empresa.colillas.auth.dto;

public record LoginResponse(
        String token,
        String tokenType,
        long expiresIn,
        UserProfile usuario
) {
}

package com.empresa.colillas.exception;

import java.util.Map;

public record ApiError(
        int status,
        String error,
        String message,
        Map<String, String> detalles
) {
    public ApiError(int status, String error, String message) {
        this(status, error, message, null);
    }
}

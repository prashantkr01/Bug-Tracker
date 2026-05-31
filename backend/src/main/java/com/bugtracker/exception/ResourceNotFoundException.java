package com.bugtracker.exception;

/**
 * Exception thrown when a requested resource is not found.
 * Returns HTTP 404 status.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}

package com.bugtracker.exception;

/**
 * Exception thrown for bad/invalid requests.
 * Returns HTTP 400 status.
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}

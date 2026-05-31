package com.bugtracker.dto;

import lombok.*;

/**
 * DTO for authentication response - returned after successful login/register.
 * Contains the JWT token and user details.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private Long id;
    private String name;
    private String email;
    private String role;
}

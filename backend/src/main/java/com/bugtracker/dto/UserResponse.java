package com.bugtracker.dto;

import lombok.*;

/**
 * DTO for user response - sent to the frontend (excludes password).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private String role;
}

package com.bugtracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

/**
 * DTO for creating or updating a bug report.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BugRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Severity is required")
    private String severity;

    // Priority is optional - defaults to MEDIUM
    private String priority;
}

package com.bugtracker.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

/**
 * DTO for updating bug status and adding resolution notes.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StatusUpdateRequest {

    @NotBlank(message = "Status is required")
    private String status;

    // Optional notes about the status change
    private String notes;
}

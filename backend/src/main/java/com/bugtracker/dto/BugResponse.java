package com.bugtracker.dto;

import lombok.*;

import java.time.LocalDateTime;

/**
 * DTO for bug response - sent to the frontend.
 * Includes all bug details plus reporter and developer names.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BugResponse {

    private Long id;
    private String title;
    private String description;
    private String category;
    private String severity;
    private String priority;
    private String status;
    private LocalDateTime createdDate;
    private LocalDateTime updatedDate;
    private String resolutionNotes;

    // Reporter info
    private Long reporterId;
    private String reporterName;

    // Assigned developer info
    private Long assignedDeveloperId;
    private String assignedDeveloperName;
}

package com.bugtracker.dto;

import lombok.*;

import java.time.LocalDateTime;

/**
 * DTO for bug history response - shows a single status change event.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BugHistoryResponse {

    private Long id;
    private String oldStatus;
    private String newStatus;
    private String changedByName;
    private LocalDateTime changedAt;
    private String notes;
}

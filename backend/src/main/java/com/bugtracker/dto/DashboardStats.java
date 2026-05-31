package com.bugtracker.dto;

import lombok.*;

import java.util.Map;

/**
 * DTO for dashboard statistics.
 * Used for both User and Admin dashboards.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {

    // Generic map to hold stat key-value pairs
    // e.g., "totalBugs" -> 10, "newBugs" -> 3
    private Map<String, Long> stats;
}

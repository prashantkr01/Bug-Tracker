package com.bugtracker.controller;

import com.bugtracker.dto.DashboardStats;
import com.bugtracker.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for dashboard statistics.
 * Provides aggregated data for User and Admin dashboards.
 */
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    /**
     * GET /api/dashboard/user
     * Get statistics for the User Dashboard.
     */
    @GetMapping("/user")
    public ResponseEntity<DashboardStats> getUserStats(Authentication auth) {
        return ResponseEntity.ok(dashboardService.getUserStats(auth.getName()));
    }

    /**
     * GET /api/dashboard/admin
     * Get statistics for the Admin Dashboard.
     */
    @GetMapping("/admin")
    public ResponseEntity<DashboardStats> getAdminStats() {
        return ResponseEntity.ok(dashboardService.getAdminStats());
    }
}

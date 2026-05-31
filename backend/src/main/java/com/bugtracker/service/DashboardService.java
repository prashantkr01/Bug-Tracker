package com.bugtracker.service;

import com.bugtracker.dto.DashboardStats;
import com.bugtracker.entity.User;
import com.bugtracker.enums.*;
import com.bugtracker.exception.ResourceNotFoundException;
import com.bugtracker.repository.BugRepository;
import com.bugtracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Service for dashboard statistics.
 * Provides aggregated counts for both User and Admin dashboards.
 */
@Service
public class DashboardService {

    @Autowired
    private BugRepository bugRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Get statistics for the User Dashboard.
     * Shows counts for the logged-in user's bugs.
     */
    public DashboardStats getUserStats(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Long userId = user.getId();
        Map<String, Long> stats = new LinkedHashMap<>();

        stats.put("totalBugs", bugRepository.countByReporterId(userId));
        stats.put("openBugs", bugRepository.countByReporterIdAndStatus(userId, BugStatus.NEW));
        stats.put("inProgressBugs",
                bugRepository.countByReporterIdAndStatus(userId, BugStatus.IN_PROGRESS) +
                bugRepository.countByReporterIdAndStatus(userId, BugStatus.ASSIGNED) +
                bugRepository.countByReporterIdAndStatus(userId, BugStatus.TESTING));
        stats.put("resolvedBugs",
                bugRepository.countByReporterIdAndStatus(userId, BugStatus.RESOLVED) +
                bugRepository.countByReporterIdAndStatus(userId, BugStatus.CLOSED));

        return new DashboardStats(stats);
    }

    /**
     * Get statistics for the Admin Dashboard.
     * Shows overall system stats.
     */
    public DashboardStats getAdminStats() {
        Map<String, Long> stats = new LinkedHashMap<>();

        stats.put("totalBugs", bugRepository.count());
        stats.put("newBugs", bugRepository.countByStatus(BugStatus.NEW));
        stats.put("assignedBugs", bugRepository.countByStatus(BugStatus.ASSIGNED));
        stats.put("resolvedBugs",
                bugRepository.countByStatus(BugStatus.RESOLVED) +
                bugRepository.countByStatus(BugStatus.CLOSED));
        stats.put("criticalBugs", bugRepository.countBySeverity(Severity.CRITICAL));
        stats.put("totalDevelopers", userRepository.countByRole(Role.ADMIN));

        return new DashboardStats(stats);
    }
}

package com.bugtracker.repository;

import com.bugtracker.entity.Bug;
import com.bugtracker.enums.BugStatus;
import com.bugtracker.enums.Severity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Bug entity - provides database operations for bugs.
 */
@Repository
public interface BugRepository extends JpaRepository<Bug, Long> {

    // Find all bugs reported by a specific user
    List<Bug> findByReporterIdOrderByCreatedDateDesc(Long reporterId);

    // Find all bugs assigned to a specific developer
    List<Bug> findByAssignedDeveloperIdOrderByCreatedDateDesc(Long developerId);

    // Find all bugs ordered by creation date (newest first)
    List<Bug> findAllByOrderByCreatedDateDesc();

    // Count bugs by status (for dashboard stats)
    long countByStatus(BugStatus status);

    // Count bugs by severity (for critical bugs count)
    long countBySeverity(Severity severity);

    // Count bugs by reporter and status (for user dashboard)
    long countByReporterIdAndStatus(Long reporterId, BugStatus status);

    // Count all bugs by reporter (for user dashboard total)
    long countByReporterId(Long reporterId);
}

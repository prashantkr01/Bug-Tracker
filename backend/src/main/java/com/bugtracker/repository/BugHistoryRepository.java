package com.bugtracker.repository;

import com.bugtracker.entity.BugHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for BugHistory entity - provides database operations for bug history.
 */
@Repository
public interface BugHistoryRepository extends JpaRepository<BugHistory, Long> {

    // Get all history entries for a bug, sorted by most recent first
    List<BugHistory> findByBugIdOrderByChangedAtDesc(Long bugId);
}

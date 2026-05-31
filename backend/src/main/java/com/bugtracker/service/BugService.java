package com.bugtracker.service;

import com.bugtracker.dto.*;
import com.bugtracker.entity.*;
import com.bugtracker.enums.*;
import com.bugtracker.exception.*;
import com.bugtracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for bug management operations.
 * Handles creating, updating, assigning, and tracking bugs.
 */
@Service
public class BugService {

    @Autowired
    private BugRepository bugRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BugHistoryRepository bugHistoryRepository;

    /**
     * Create a new bug report.
     */
    public BugResponse createBug(BugRequest request, String reporterEmail) {
        // Find the reporter
        User reporter = userRepository.findByEmail(reporterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Create bug entity
        Bug bug = new Bug();
        bug.setTitle(request.getTitle());
        bug.setDescription(request.getDescription());
        bug.setCategory(Category.valueOf(request.getCategory().toUpperCase()));
        bug.setSeverity(Severity.valueOf(request.getSeverity().toUpperCase()));
        bug.setPriority(request.getPriority() != null ?
                Priority.valueOf(request.getPriority().toUpperCase()) : Priority.MEDIUM);
        bug.setStatus(BugStatus.NEW);
        bug.setReporter(reporter);

        // Save bug
        bug = bugRepository.save(bug);

        // Record initial history entry
        recordHistory(bug, null, "NEW", reporter, "Bug created");

        return mapToResponse(bug);
    }

    /**
     * Get all bugs (for admin).
     */
    public List<BugResponse> getAllBugs() {
        return bugRepository.findAllByOrderByCreatedDateDesc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get bugs reported by a specific user.
     */
    public List<BugResponse> getBugsByReporter(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return bugRepository.findByReporterIdOrderByCreatedDateDesc(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a single bug by ID.
     */
    public BugResponse getBugById(Long id) {
        Bug bug = bugRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found with id: " + id));
        return mapToResponse(bug);
    }

    /**
     * Update a bug (only allowed before assignment).
     */
    public BugResponse updateBug(Long id, BugRequest request, String userEmail) {
        Bug bug = bugRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found with id: " + id));

        // Only allow editing if bug is still NEW (not yet assigned)
        if (bug.getStatus() != BugStatus.NEW) {
            throw new BadRequestException("Cannot edit bug after it has been assigned");
        }

        // Only the reporter can edit their own bug
        if (!bug.getReporter().getEmail().equals(userEmail)) {
            throw new BadRequestException("You can only edit your own bugs");
        }

        // Update fields
        bug.setTitle(request.getTitle());
        bug.setDescription(request.getDescription());
        bug.setCategory(Category.valueOf(request.getCategory().toUpperCase()));
        bug.setSeverity(Severity.valueOf(request.getSeverity().toUpperCase()));
        if (request.getPriority() != null) {
            bug.setPriority(Priority.valueOf(request.getPriority().toUpperCase()));
        }

        bug = bugRepository.save(bug);
        return mapToResponse(bug);
    }

    /**
     * Delete a bug (only allowed before assignment).
     */
    public void deleteBug(Long id, String userEmail) {
        Bug bug = bugRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found with id: " + id));

        // Only allow deletion if bug is still NEW
        if (bug.getStatus() != BugStatus.NEW) {
            throw new BadRequestException("Cannot delete bug after it has been assigned");
        }

        // Only the reporter can delete their own bug
        if (!bug.getReporter().getEmail().equals(userEmail)) {
            throw new BadRequestException("You can only delete your own bugs");
        }

        // Delete history first, then the bug
        bugHistoryRepository.deleteAll(bugHistoryRepository.findByBugIdOrderByChangedAtDesc(id));
        bugRepository.delete(bug);
    }

    /**
     * Assign a bug to a developer (admin only).
     */
    public BugResponse assignBug(Long bugId, Long developerId, String adminEmail) {
        Bug bug = bugRepository.findById(bugId)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found"));

        User developer = userRepository.findById(developerId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));

        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));

        String oldStatus = bug.getStatus().name();
        bug.setAssignedDeveloper(developer);
        bug.setStatus(BugStatus.ASSIGNED);
        bug = bugRepository.save(bug);

        // Record history
        recordHistory(bug, oldStatus, "ASSIGNED", admin,
                "Assigned to " + developer.getName());

        return mapToResponse(bug);
    }

    /**
     * Update bug status (admin only).
     */
    public BugResponse updateStatus(Long bugId, StatusUpdateRequest request, String adminEmail) {
        Bug bug = bugRepository.findById(bugId)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found"));

        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String oldStatus = bug.getStatus().name();
        BugStatus newStatus = BugStatus.valueOf(request.getStatus().toUpperCase());
        bug.setStatus(newStatus);

        // If resolved, save resolution notes
        if (request.getNotes() != null && !request.getNotes().isEmpty()) {
            bug.setResolutionNotes(request.getNotes());
        }

        bug = bugRepository.save(bug);

        // Record history
        recordHistory(bug, oldStatus, newStatus.name(), admin, request.getNotes());

        return mapToResponse(bug);
    }

    /**
     * Get bug history (timeline of changes).
     */
    public List<BugHistoryResponse> getBugHistory(Long bugId) {
        // Verify bug exists
        bugRepository.findById(bugId)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found"));

        return bugHistoryRepository.findByBugIdOrderByChangedAtDesc(bugId)
                .stream()
                .map(this::mapHistoryToResponse)
                .collect(Collectors.toList());
    }

    // ========== HELPER METHODS ==========

    /**
     * Record a status change in bug history.
     */
    private void recordHistory(Bug bug, String oldStatus, String newStatus,
                               User changedBy, String notes) {
        BugHistory history = new BugHistory();
        history.setBug(bug);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setChangedBy(changedBy);
        history.setNotes(notes);
        bugHistoryRepository.save(history);
    }

    /**
     * Convert Bug entity to BugResponse DTO.
     */
    private BugResponse mapToResponse(Bug bug) {
        BugResponse response = new BugResponse();
        response.setId(bug.getId());
        response.setTitle(bug.getTitle());
        response.setDescription(bug.getDescription());
        response.setCategory(bug.getCategory().name());
        response.setSeverity(bug.getSeverity().name());
        response.setPriority(bug.getPriority().name());
        response.setStatus(bug.getStatus().name());
        response.setCreatedDate(bug.getCreatedDate());
        response.setUpdatedDate(bug.getUpdatedDate());
        response.setResolutionNotes(bug.getResolutionNotes());

        // Reporter info
        response.setReporterId(bug.getReporter().getId());
        response.setReporterName(bug.getReporter().getName());

        // Assigned developer info (may be null)
        if (bug.getAssignedDeveloper() != null) {
            response.setAssignedDeveloperId(bug.getAssignedDeveloper().getId());
            response.setAssignedDeveloperName(bug.getAssignedDeveloper().getName());
        }

        return response;
    }

    /**
     * Convert BugHistory entity to BugHistoryResponse DTO.
     */
    private BugHistoryResponse mapHistoryToResponse(BugHistory history) {
        BugHistoryResponse response = new BugHistoryResponse();
        response.setId(history.getId());
        response.setOldStatus(history.getOldStatus());
        response.setNewStatus(history.getNewStatus());
        response.setChangedByName(history.getChangedBy().getName());
        response.setChangedAt(history.getChangedAt());
        response.setNotes(history.getNotes());
        return response;
    }
}

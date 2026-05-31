package com.bugtracker.controller;

import com.bugtracker.dto.*;
import com.bugtracker.service.BugService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for bug management operations.
 * Handles CRUD, assignment, status updates, and history.
 */
@RestController
@RequestMapping("/api/bugs")
public class BugController {

    @Autowired
    private BugService bugService;

    /**
     * POST /api/bugs
     * Create a new bug report.
     */
    @PostMapping
    public ResponseEntity<BugResponse> createBug(
            @Valid @RequestBody BugRequest request,
            Authentication auth) {
        BugResponse response = bugService.createBug(request, auth.getName());
        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/bugs
     * Get all bugs (admin view).
     */
    @GetMapping
    public ResponseEntity<List<BugResponse>> getAllBugs() {
        return ResponseEntity.ok(bugService.getAllBugs());
    }

    /**
     * GET /api/bugs/my
     * Get bugs reported by the logged-in user.
     */
    @GetMapping("/my")
    public ResponseEntity<List<BugResponse>> getMyBugs(Authentication auth) {
        return ResponseEntity.ok(bugService.getBugsByReporter(auth.getName()));
    }

    /**
     * GET /api/bugs/{id}
     * Get a single bug by ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<BugResponse> getBugById(@PathVariable Long id) {
        return ResponseEntity.ok(bugService.getBugById(id));
    }

    /**
     * PUT /api/bugs/{id}
     * Update a bug (only before assignment).
     */
    @PutMapping("/{id}")
    public ResponseEntity<BugResponse> updateBug(
            @PathVariable Long id,
            @Valid @RequestBody BugRequest request,
            Authentication auth) {
        return ResponseEntity.ok(bugService.updateBug(id, request, auth.getName()));
    }

    /**
     * DELETE /api/bugs/{id}
     * Delete a bug (only before assignment).
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBug(@PathVariable Long id, Authentication auth) {
        bugService.deleteBug(id, auth.getName());
        return ResponseEntity.ok("Bug deleted successfully");
    }

    /**
     * PUT /api/bugs/{bugId}/assign/{developerId}
     * Assign a bug to a developer (admin only).
     */
    @PutMapping("/{bugId}/assign/{developerId}")
    public ResponseEntity<BugResponse> assignBug(
            @PathVariable Long bugId,
            @PathVariable Long developerId,
            Authentication auth) {
        return ResponseEntity.ok(bugService.assignBug(bugId, developerId, auth.getName()));
    }

    /**
     * PUT /api/bugs/{id}/status
     * Update bug status (admin only).
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<BugResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            Authentication auth) {
        return ResponseEntity.ok(bugService.updateStatus(id, request, auth.getName()));
    }

    /**
     * GET /api/bugs/{id}/history
     * Get the status change history for a bug.
     */
    @GetMapping("/{id}/history")
    public ResponseEntity<List<BugHistoryResponse>> getBugHistory(@PathVariable Long id) {
        return ResponseEntity.ok(bugService.getBugHistory(id));
    }
}

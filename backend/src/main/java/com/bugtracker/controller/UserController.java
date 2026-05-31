package com.bugtracker.controller;

import com.bugtracker.dto.UserResponse;
import com.bugtracker.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for user management (admin only).
 * Handles listing users, changing roles, and deleting users.
 */
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    /**
     * GET /api/users
     * Get all users.
     */
    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    /**
     * GET /api/users/developers
     * Get all developers/admins (for assignment dropdown).
     */
    @GetMapping("/developers")
    public ResponseEntity<List<UserResponse>> getDevelopers() {
        return ResponseEntity.ok(userService.getDevelopers());
    }

    /**
     * PUT /api/users/{id}/role
     * Update a user's role.
     * Request body: { "role": "ADMIN" } or { "role": "USER" }
     */
    @PutMapping("/{id}/role")
    public ResponseEntity<UserResponse> updateRole(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String role = body.get("role");
        return ResponseEntity.ok(userService.updateUserRole(id, role));
    }

    /**
     * DELETE /api/users/{id}
     * Delete a user.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok("User deleted successfully");
    }
}

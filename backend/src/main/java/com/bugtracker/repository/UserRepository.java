package com.bugtracker.repository;

import com.bugtracker.entity.User;
import com.bugtracker.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for User entity - provides database operations for users.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email (used for login/authentication)
    Optional<User> findByEmail(String email);

    // Check if email already exists (used for registration)
    boolean existsByEmail(String email);

    // Find all users with a specific role
    List<User> findByRole(Role role);

    // Count users by role (for dashboard stats)
    long countByRole(Role role);
}

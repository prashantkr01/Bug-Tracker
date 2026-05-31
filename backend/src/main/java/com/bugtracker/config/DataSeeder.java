package com.bugtracker.config;

import com.bugtracker.entity.Bug;
import com.bugtracker.entity.BugHistory;
import com.bugtracker.entity.User;
import com.bugtracker.enums.*;
import com.bugtracker.repository.BugHistoryRepository;
import com.bugtracker.repository.BugRepository;
import com.bugtracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Data Seeder - creates sample data on application startup.
 * Creates a default admin account and sample users/bugs for testing.
 * Only runs if the database is empty.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BugRepository bugRepository;

    @Autowired
    private BugHistoryRepository bugHistoryRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Only seed if database is empty
        if (userRepository.count() > 0) {
            return;
        }

        System.out.println("========================================");
        System.out.println("  Seeding sample data...");
        System.out.println("========================================");

        // ---- Create Users ----

        // Admin user
        User admin = new User();
        admin.setName("Admin User");
        admin.setEmail("admin@bugtracker.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole(Role.ADMIN);
        admin = userRepository.save(admin);

        // Developer user
        User dev = new User();
        dev.setName("John Developer");
        dev.setEmail("john@bugtracker.com");
        dev.setPassword(passwordEncoder.encode("dev123"));
        dev.setRole(Role.ADMIN);
        dev = userRepository.save(dev);

        // Regular user
        User user1 = new User();
        user1.setName("Alice Reporter");
        user1.setEmail("alice@bugtracker.com");
        user1.setPassword(passwordEncoder.encode("user123"));
        user1.setRole(Role.USER);
        user1 = userRepository.save(user1);

        // Another regular user
        User user2 = new User();
        user2.setName("Bob Tester");
        user2.setEmail("bob@bugtracker.com");
        user2.setPassword(passwordEncoder.encode("user123"));
        user2.setRole(Role.USER);
        user2 = userRepository.save(user2);

        // ---- Create Sample Bugs ----

        // Bug 1 - New
        Bug bug1 = new Bug();
        bug1.setTitle("Login page not loading on mobile devices");
        bug1.setDescription("The login page fails to render properly on mobile browsers. The form fields overlap and the submit button is not visible.");
        bug1.setCategory(Category.UI);
        bug1.setSeverity(Severity.HIGH);
        bug1.setPriority(Priority.HIGH);
        bug1.setStatus(BugStatus.NEW);
        bug1.setReporter(user1);
        bug1 = bugRepository.save(bug1);
        createHistory(bug1, null, "NEW", user1, "Bug created");

        // Bug 2 - Assigned
        Bug bug2 = new Bug();
        bug2.setTitle("Database connection timeout during peak hours");
        bug2.setDescription("The application throws connection timeout errors when more than 100 concurrent users are accessing the system.");
        bug2.setCategory(Category.DATABASE);
        bug2.setSeverity(Severity.CRITICAL);
        bug2.setPriority(Priority.URGENT);
        bug2.setStatus(BugStatus.ASSIGNED);
        bug2.setReporter(user1);
        bug2.setAssignedDeveloper(dev);
        bug2 = bugRepository.save(bug2);
        createHistory(bug2, null, "NEW", user1, "Bug created");
        createHistory(bug2, "NEW", "ASSIGNED", admin, "Assigned to John Developer");

        // Bug 3 - In Progress
        Bug bug3 = new Bug();
        bug3.setTitle("Search functionality returns incorrect results");
        bug3.setDescription("When searching for users by name, the search returns results that don't match the query. Seems like a query issue.");
        bug3.setCategory(Category.FUNCTIONALITY);
        bug3.setSeverity(Severity.MEDIUM);
        bug3.setPriority(Priority.MEDIUM);
        bug3.setStatus(BugStatus.IN_PROGRESS);
        bug3.setReporter(user2);
        bug3.setAssignedDeveloper(dev);
        bug3 = bugRepository.save(bug3);
        createHistory(bug3, null, "NEW", user2, "Bug created");
        createHistory(bug3, "NEW", "ASSIGNED", admin, "Assigned to John Developer");
        createHistory(bug3, "ASSIGNED", "IN_PROGRESS", dev, "Started working on the fix");

        // Bug 4 - Resolved
        Bug bug4 = new Bug();
        bug4.setTitle("Password reset email not sending");
        bug4.setDescription("Users are not receiving the password reset email. The SMTP configuration might be incorrect.");
        bug4.setCategory(Category.BACKEND);
        bug4.setSeverity(Severity.HIGH);
        bug4.setPriority(Priority.HIGH);
        bug4.setStatus(BugStatus.RESOLVED);
        bug4.setReporter(user2);
        bug4.setAssignedDeveloper(admin);
        bug4.setResolutionNotes("Fixed SMTP configuration and added retry logic.");
        bug4 = bugRepository.save(bug4);
        createHistory(bug4, null, "NEW", user2, "Bug created");
        createHistory(bug4, "NEW", "ASSIGNED", admin, "Self-assigned");
        createHistory(bug4, "ASSIGNED", "IN_PROGRESS", admin, "Investigating SMTP config");
        createHistory(bug4, "IN_PROGRESS", "RESOLVED", admin, "Fixed SMTP configuration and added retry logic");

        // Bug 5 - New
        Bug bug5 = new Bug();
        bug5.setTitle("CSS styling broken on dashboard charts");
        bug5.setDescription("The pie charts on the dashboard are not displaying colors correctly. All sections appear gray.");
        bug5.setCategory(Category.UI);
        bug5.setSeverity(Severity.LOW);
        bug5.setPriority(Priority.LOW);
        bug5.setStatus(BugStatus.NEW);
        bug5.setReporter(user1);
        bug5 = bugRepository.save(bug5);
        createHistory(bug5, null, "NEW", user1, "Bug created");

        // Bug 6 - New Critical
        Bug bug6 = new Bug();
        bug6.setTitle("Security vulnerability in file upload");
        bug6.setDescription("The file upload feature does not properly validate file types, allowing potential malicious file uploads.");
        bug6.setCategory(Category.SECURITY);
        bug6.setSeverity(Severity.CRITICAL);
        bug6.setPriority(Priority.URGENT);
        bug6.setStatus(BugStatus.NEW);
        bug6.setReporter(user2);
        bug6 = bugRepository.save(bug6);
        createHistory(bug6, null, "NEW", user2, "Bug created");

        System.out.println("========================================");
        System.out.println("  Sample data seeded successfully!");
        System.out.println("  Admin: admin@bugtracker.com / admin123");
        System.out.println("  User:  alice@bugtracker.com / user123");
        System.out.println("========================================");
    }

    private void createHistory(Bug bug, String oldStatus, String newStatus,
                               User changedBy, String notes) {
        BugHistory history = new BugHistory();
        history.setBug(bug);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setChangedBy(changedBy);
        history.setNotes(notes);
        bugHistoryRepository.save(history);
    }
}

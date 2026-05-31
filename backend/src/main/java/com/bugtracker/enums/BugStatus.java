package com.bugtracker.enums;

/**
 * Bug lifecycle status values.
 * Follows the workflow: NEW -> ASSIGNED -> IN_PROGRESS -> TESTING -> RESOLVED -> CLOSED
 */
public enum BugStatus {
    NEW,
    ASSIGNED,
    IN_PROGRESS,
    TESTING,
    RESOLVED,
    CLOSED
}

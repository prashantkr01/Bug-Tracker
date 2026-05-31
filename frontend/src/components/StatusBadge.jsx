/**
 * StatusBadge - color-coded badge showing bug status.
 */
function StatusBadge({ status }) {
  const styles = {
    NEW: 'bg-blue-50/40 text-blue-700 border border-blue-200/50',
    ASSIGNED: 'bg-indigo-50/40 text-indigo-700 border border-indigo-200/50',
    IN_PROGRESS: 'bg-amber-50/40 text-amber-700 border border-amber-200/50',
    TESTING: 'bg-purple-50/40 text-purple-700 border border-purple-200/50',
    RESOLVED: 'bg-emerald-50/40 text-emerald-700 border border-emerald-200/50',
    CLOSED: 'bg-zinc-50 text-zinc-500 border border-zinc-200/60',
  };

  // Format status for display (e.g., "IN_PROGRESS" -> "In Progress")
  const formatStatus = (s) => {
    return s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\B\w+/g, (c) => c.toLowerCase());
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide ${styles[status] || styles.NEW}`}>
      {formatStatus(status)}
    </span>
  );
}

export default StatusBadge;

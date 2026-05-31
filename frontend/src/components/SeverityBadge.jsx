/**
 * SeverityBadge - color-coded badge showing bug severity.
 */
function SeverityBadge({ severity }) {
  const styles = {
    LOW: 'bg-zinc-50 text-zinc-600 border border-zinc-200/60',
    MEDIUM: 'bg-amber-50/40 text-amber-700 border border-amber-200/50',
    HIGH: 'bg-orange-50/40 text-orange-700 border border-orange-200/50',
    CRITICAL: 'bg-red-50/40 text-red-700 border border-red-200/50',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide ${styles[severity] || styles.MEDIUM}`}>
      {severity}
    </span>
  );
}

export default SeverityBadge;

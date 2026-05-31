import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import SeverityBadge from './SeverityBadge';

/**
 * BugTable - reusable table component for displaying bugs.
 * Used on dashboards, My Bugs page, and Manage Bugs page.
 */
function BugTable({ bugs, showReporter = false, showDeveloper = false, onRowClick = true }) {
  const navigate = useNavigate();

  if (bugs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No bugs found</p>
        <p className="text-sm mt-1">Bugs will appear here once reported.</p>
      </div>
    );
  }

  const handleRowClick = (bugId) => {
    if (onRowClick) {
      navigate(`/bugs/${bugId}`);
    }
  };

  // Format date for display
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-zinc-100 bg-zinc-50/40">
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">ID</th>
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Title</th>
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Status</th>
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Severity</th>
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Category</th>
            {showReporter && (
              <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Reporter</th>
            )}
            {showDeveloper && (
              <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Developer</th>
            )}
            <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100/70">
          {bugs.map((bug) => (
            <tr
              key={bug.id}
              onClick={() => handleRowClick(bug.id)}
              className="hover:bg-zinc-50/50 cursor-pointer transition-colors"
            >
              <td className="py-3 px-5 text-sm text-zinc-400">#{bug.id}</td>
              <td className="py-3 px-5 text-sm font-medium text-zinc-900 max-w-xs truncate">{bug.title}</td>
              <td className="py-3 px-5"><StatusBadge status={bug.status} /></td>
              <td className="py-3 px-5"><SeverityBadge severity={bug.severity} /></td>
              <td className="py-3 px-5 text-sm text-zinc-500">{bug.category}</td>
              {showReporter && (
                <td className="py-3 px-5 text-sm text-zinc-600">{bug.reporterName}</td>
              )}
              {showDeveloper && (
                <td className="py-3 px-5 text-sm text-zinc-600">{bug.assignedDeveloperName || <span className="text-zinc-300 italic text-xs">Unassigned</span>}</td>
              )}
              <td className="py-3 px-5 text-sm text-zinc-400">{formatDate(bug.createdDate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BugTable;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import StatusBadge from '../../components/StatusBadge';
import SeverityBadge from '../../components/SeverityBadge';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi2';

/**
 * MyBugs - shows all bugs reported by the logged-in user.
 * Allows edit/delete for bugs that are still NEW (not assigned).
 */
function MyBugs() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    try {
      const response = await api.get('/bugs/my');
      setBugs(response.data);
    } catch (error) {
      console.error('Failed to fetch bugs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bugId) => {
    if (!window.confirm('Are you sure you want to delete this bug?')) return;

    try {
      await api.delete(`/bugs/${bugId}`);
      toast.success('Bug deleted successfully');
      fetchBugs(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete bug');
    }
  };

  // Format date for display
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  if (loading) {
    return (
      <Layout title="My Bugs">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="My Bugs">
      <div className="bg-white rounded-lg border border-zinc-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-150 flex items-center justify-between bg-zinc-50/20">
          <h3 className="text-sm font-semibold text-zinc-900">
            My Bug Reports ({bugs.length})
          </h3>
          <button
            onClick={() => navigate('/user/report-bug')}
            className="bg-zinc-950 text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-zinc-900 transition-all shadow-sm"
          >
            + Report Bug
          </button>
        </div>

        {bugs.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <p className="text-base font-medium">No bugs reported yet</p>
            <p className="text-xs mt-1">Click "Report Bug" to create your first report.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/40">
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">ID</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Title</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Severity</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Category</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100/70">
                {bugs.map((bug) => (
                  <tr key={bug.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="py-3 px-5 text-sm text-zinc-400">#{bug.id}</td>
                    <td
                      className="py-3 px-5 text-sm font-medium text-zinc-900 max-w-xs truncate cursor-pointer hover:text-zinc-650"
                      onClick={() => navigate(`/bugs/${bug.id}`)}
                    >
                      {bug.title}
                    </td>
                    <td className="py-3 px-5"><StatusBadge status={bug.status} /></td>
                    <td className="py-3 px-5"><SeverityBadge severity={bug.severity} /></td>
                    <td className="py-3 px-5 text-sm text-zinc-500">{bug.category}</td>
                    <td className="py-3 px-5 text-sm text-zinc-400">{formatDate(bug.createdDate)}</td>
                    <td className="py-3 px-5">
                      {/* Only show edit/delete for NEW bugs (not yet assigned) */}
                      {bug.status === 'NEW' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => navigate(`/bugs/${bug.id}`)}
                            className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors"
                            title="Edit"
                          >
                            <HiOutlinePencil className="text-base" />
                          </button>
                          <button
                            onClick={() => handleDelete(bug.id)}
                            className="p-1 text-zinc-400 hover:text-red-650 transition-colors"
                            title="Delete"
                          >
                            <HiOutlineTrash className="text-base" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default MyBugs;

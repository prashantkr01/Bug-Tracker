import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import StatusBadge from '../../components/StatusBadge';
import SeverityBadge from '../../components/SeverityBadge';
import api from '../../api/axios';
import toast from 'react-hot-toast';

/**
 * ManageBugs - admin page for managing all bugs.
 * Allows assigning developers, updating status, and adding resolution notes.
 */
function ManageBugs() {
  const [bugs, setBugs] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [statusModal, setStatusModal] = useState(null); // { bugId, currentStatus }
  const [statusForm, setStatusForm] = useState({ status: '', notes: '' });
  const navigate = useNavigate();

  const statuses = ['NEW', 'ASSIGNED', 'IN_PROGRESS', 'TESTING', 'RESOLVED', 'CLOSED'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bugsRes, devsRes] = await Promise.all([
        api.get('/bugs'),
        api.get('/users/developers'),
      ]);
      setBugs(bugsRes.data);
      setDevelopers(devsRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Assign a developer to a bug
  const handleAssign = async (bugId, developerId) => {
    if (!developerId) return;
    try {
      await api.put(`/bugs/${bugId}/assign/${developerId}`);
      toast.success('Bug assigned successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to assign bug');
    }
  };

  // Open status update modal
  const openStatusModal = (bugId, currentStatus) => {
    setStatusModal({ bugId, currentStatus });
    setStatusForm({ status: currentStatus, notes: '' });
  };

  // Submit status update
  const handleStatusUpdate = async () => {
    try {
      await api.put(`/bugs/${statusModal.bugId}/status`, statusForm);
      toast.success('Status updated successfully');
      setStatusModal(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update status');
    }
  };

  // Filter bugs by status
  const filteredBugs = filter === 'ALL'
    ? bugs
    : bugs.filter(bug => bug.status === filter);

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric',
    });
  };

  if (loading) {
    return (
      <Layout title="Manage Bugs">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Manage Bugs">
      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 mb-6 flex-wrap">
        {['ALL', ...statuses].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all duration-150 ${
              filter === status
                ? 'bg-zinc-950 text-white shadow-sm'
                : 'bg-white text-zinc-500 border border-zinc-200/60 hover:bg-zinc-50 hover:text-zinc-900'
            }`}
          >
            {status.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Bugs Table */}
      <div className="bg-white rounded-lg border border-zinc-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-150 bg-zinc-50/20">
          <h3 className="text-sm font-semibold text-zinc-900">
            All Bugs ({filteredBugs.length})
          </h3>
        </div>

        {filteredBugs.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <p className="text-sm font-medium">No bugs found for this filter.</p>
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
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Reporter</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Assign To</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100/70">
                {filteredBugs.map((bug) => (
                  <tr key={bug.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="py-3 px-5 text-sm text-zinc-400">#{bug.id}</td>
                    <td
                      className="py-3 px-5 text-sm font-medium text-zinc-900 max-w-[180px] truncate cursor-pointer hover:text-zinc-650"
                      onClick={() => navigate(`/bugs/${bug.id}`)}
                    >
                      {bug.title}
                    </td>
                    <td className="py-3 px-5"><StatusBadge status={bug.status} /></td>
                    <td className="py-3 px-5"><SeverityBadge severity={bug.severity} /></td>
                    <td className="py-3 px-5 text-sm text-zinc-500">{bug.reporterName}</td>
                    <td className="py-3 px-5">
                      <select
                        value={bug.assignedDeveloperId || ''}
                        onChange={(e) => handleAssign(bug.id, e.target.value)}
                        className="px-2 py-1 border border-zinc-200 rounded text-[11px] font-medium bg-white text-zinc-700 focus:border-zinc-950"
                      >
                        <option value="">Unassigned</option>
                        {developers.map((dev) => (
                          <option key={dev.id} value={dev.id}>{dev.name}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-5 text-sm text-zinc-400">{formatDate(bug.createdDate)}</td>
                    <td className="py-3 px-5">
                      <button
                        onClick={() => openStatusModal(bug.id, bug.status)}
                        className="text-xs font-semibold text-zinc-950 hover:underline"
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Status Update Modal */}
      {statusModal && (
        <div className="fixed inset-0 bg-zinc-950/15 backdrop-blur-[1px] flex items-center justify-center z-50 transition-all">
          <div className="bg-white rounded-lg border border-zinc-200/80 p-6 w-full max-w-sm mx-4 shadow-xl">
            <h3 className="text-sm font-semibold text-zinc-900 mb-4">Update Bug Status</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">New Status</label>
                <select
                  value={statusForm.status}
                  onChange={(e) => setStatusForm({ ...statusForm, status: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 bg-white"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Notes (optional)</label>
                <textarea
                  value={statusForm.notes}
                  onChange={(e) => setStatusForm({ ...statusForm, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 resize-none"
                  placeholder="Add comments or resolution notes..."
                />
              </div>

              <div className="flex gap-2.5 justify-end pt-2">
                <button
                  onClick={() => setStatusModal(null)}
                  className="px-4 py-2 border border-zinc-200 rounded text-xs font-semibold text-zinc-500 hover:bg-zinc-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStatusUpdate}
                  className="bg-zinc-950 text-white px-4 py-2 rounded text-xs font-semibold hover:bg-zinc-900 transition-colors"
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default ManageBugs;

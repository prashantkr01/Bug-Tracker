import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import StatusBadge from '../../components/StatusBadge';
import SeverityBadge from '../../components/SeverityBadge';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

/**
 * BugDetails - detailed view of a single bug with edit form and history timeline.
 */
function BugDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bug, setBug] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({});

  const categories = ['UI', 'BACKEND', 'DATABASE', 'NETWORK', 'SECURITY', 'PERFORMANCE', 'FUNCTIONALITY', 'OTHER'];
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  useEffect(() => {
    fetchBugDetails();
  }, [id]);

  const fetchBugDetails = async () => {
    try {
      const [bugRes, historyRes] = await Promise.all([
        api.get(`/bugs/${id}`),
        api.get(`/bugs/${id}/history`),
      ]);
      setBug(bugRes.data);
      setHistory(historyRes.data);
      setEditData({
        title: bugRes.data.title,
        description: bugRes.data.description,
        category: bugRes.data.category,
        severity: bugRes.data.severity,
      });
    } catch (error) {
      toast.error('Bug not found');
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    try {
      await api.put(`/bugs/${id}`, editData);
      toast.success('Bug updated successfully');
      setEditing(false);
      fetchBugDetails();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update bug');
    }
  };

  // Format date/time
  const formatDateTime = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  // Check if current user can edit this bug
  const canEdit = bug && bug.status === 'NEW' && bug.reporterId === user?.id;

  if (loading) {
    return (
      <Layout title="Bug Details">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  if (!bug) return null;

  return (
    <Layout title={`Bug #${bug.id}`}>
      <div className="max-w-3xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-900 mb-4 flex items-center gap-1 transition-colors"
        >
          ← Back
        </button>

        {/* Bug Details Card */}
        <div className="bg-white rounded-lg border border-zinc-200/80 p-6 mb-6 shadow-sm">
          {editing ? (
            /* Edit Mode */
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Title</label>
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Description</label>
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  rows={5}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Category</label>
                  <select
                    value={editData.category}
                    onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 bg-white"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Severity</label>
                  <select
                    value={editData.severity}
                    onChange={(e) => setEditData({ ...editData, severity: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 bg-white"
                  >
                    {severities.map((sev) => (
                      <option key={sev} value={sev}>{sev}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSaveEdit}
                  className="bg-zinc-950 text-white px-5 py-2 rounded text-sm font-semibold hover:bg-zinc-900 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="px-5 py-2 border border-zinc-200 rounded text-sm font-semibold text-zinc-500 hover:bg-zinc-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            /* View Mode */
            <>
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight mb-2">{bug.title}</h3>
                  <div className="flex items-center gap-2.5">
                    <StatusBadge status={bug.status} />
                    <SeverityBadge severity={bug.severity} />
                    <span className="text-[10px] font-semibold text-zinc-450 uppercase tracking-wider">Priority: {bug.priority}</span>
                  </div>
                </div>
                {canEdit && (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-xs font-semibold text-zinc-950 hover:underline"
                  >
                    Edit Bug
                  </button>
                )}
              </div>

              <div className="prose prose-sm max-w-none mb-6">
                <p className="text-zinc-650 text-sm leading-relaxed whitespace-pre-wrap">{bug.description}</p>
              </div>

              {/* Bug Metadata */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-zinc-50 border border-zinc-200/50 rounded">
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Category</p>
                  <p className="text-xs font-semibold text-zinc-800">{bug.category}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Reporter</p>
                  <p className="text-xs font-semibold text-zinc-800">{bug.reporterName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Assigned To</p>
                  <p className="text-xs font-semibold text-zinc-800">{bug.assignedDeveloperName || <span className="text-zinc-400 font-normal italic">Unassigned</span>}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Created</p>
                  <p className="text-xs font-semibold text-zinc-800">{formatDateTime(bug.createdDate)}</p>
                </div>
              </div>

              {/* Resolution Notes */}
              {bug.resolutionNotes && (
                <div className="mt-4 p-4 bg-emerald-50/30 rounded border border-emerald-250/50">
                  <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1">Resolution Notes</p>
                  <p className="text-xs text-emerald-800 leading-relaxed font-medium">{bug.resolutionNotes}</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bug History Timeline */}
        <div className="bg-white rounded-lg border border-zinc-200/80 p-6 shadow-sm">
          <h4 className="text-sm font-semibold text-zinc-900 mb-6">Activity History</h4>

          {history.length === 0 ? (
            <p className="text-xs text-zinc-400 font-medium">No history available.</p>
          ) : (
            <div className="space-y-4">
              {history.map((entry, index) => (
                <div key={entry.id} className="flex gap-4">
                  {/* Timeline dot and line */}
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 bg-zinc-950 rounded-full mt-1.5"></div>
                    {index < history.length - 1 && (
                      <div className="w-px flex-1 bg-zinc-150 mt-1"></div>
                    )}
                  </div>

                  {/* Entry content */}
                  <div className="pb-4 flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      {entry.oldStatus && (
                        <>
                          <StatusBadge status={entry.oldStatus} />
                          <span className="text-zinc-400 text-xs">→</span>
                        </>
                      )}
                      <StatusBadge status={entry.newStatus} />
                    </div>
                    {entry.notes && (
                      <p className="text-xs font-medium text-zinc-600 mt-1">{entry.notes}</p>
                    )}
                    <p className="text-[10px] text-zinc-400 font-medium mt-1">
                      by {entry.changedByName} · {formatDateTime(entry.changedAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default BugDetails;

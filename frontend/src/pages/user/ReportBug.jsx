import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import api from '../../api/axios';
import toast from 'react-hot-toast';

/**
 * ReportBug - form to create a new bug report.
 */
function ReportBug() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    severity: '',
  });

  // Available categories
  const categories = ['UI', 'BACKEND', 'DATABASE', 'NETWORK', 'SECURITY', 'PERFORMANCE', 'FUNCTIONALITY', 'OTHER'];

  // Available severity levels
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/bugs', formData);
      toast.success('Bug reported successfully!');
      navigate('/user/my-bugs');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to report bug');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Report Bug">
      <div className="max-w-xl">
        <div className="bg-white rounded-lg border border-zinc-200/80 p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-zinc-900 mb-6">New Bug Report</h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                Bug Title *
              </label>
              <input
                id="bug-title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950"
                placeholder="Describe the issue briefly"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                Description *
              </label>
              <textarea
                id="bug-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 resize-none"
                placeholder="Detailed steps to reproduce, expected vs actual result..."
                required
              />
            </div>

            {/* Category & Severity - side by side */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Category *
                </label>
                <select
                  id="bug-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 bg-white"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Severity *
                </label>
                <select
                  id="bug-severity"
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950 bg-white"
                  required
                >
                  <option value="">Select severity</option>
                  {severities.map((sev) => (
                    <option key={sev} value={sev}>{sev}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                id="bug-submit"
                type="submit"
                disabled={loading}
                className="bg-zinc-950 text-white px-5 py-2 rounded text-sm font-semibold hover:bg-zinc-900 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Submitting...' : 'Submit Bug Report'}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-5 py-2 border border-zinc-200 rounded text-sm font-semibold text-zinc-500 hover:bg-zinc-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ReportBug;

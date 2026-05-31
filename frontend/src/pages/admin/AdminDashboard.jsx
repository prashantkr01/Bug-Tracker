import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import BugTable from '../../components/BugTable';
import api from '../../api/axios';
import {
  HiOutlineClipboardDocumentList,
  HiOutlineEnvelopeOpen,
  HiOutlineUser,
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineCpuChip,
} from 'react-icons/hi2';

/**
 * AdminDashboard - main dashboard for admins/developers.
 * Shows system-wide bug statistics and recent bugs.
 */
function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [recentBugs, setRecentBugs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, bugsRes] = await Promise.all([
        api.get('/dashboard/admin'),
        api.get('/bugs'),
      ]);

      setStats(statsRes.data.stats);
      setRecentBugs(bugsRes.data.slice(0, 8)); // Show 8 most recent
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Admin Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Admin Dashboard">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard icon={HiOutlineClipboardDocumentList} label="Total Bugs" count={stats.totalBugs || 0} />
        <StatCard icon={HiOutlineEnvelopeOpen} label="New" count={stats.newBugs || 0} />
        <StatCard icon={HiOutlineUser} label="Assigned" count={stats.assignedBugs || 0} />
        <StatCard icon={HiOutlineCheckCircle} label="Resolved" count={stats.resolvedBugs || 0} />
        <StatCard icon={HiOutlineExclamationTriangle} label="Critical" count={stats.criticalBugs || 0} />
        <StatCard icon={HiOutlineCpuChip} label="Developers" count={stats.totalDevelopers || 0} />
      </div>

      {/* Recent Bugs */}
      <div className="bg-white rounded-lg border border-zinc-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-150 bg-zinc-50/20">
          <h3 className="text-sm font-semibold text-zinc-900">Recent Bugs</h3>
        </div>
        <BugTable bugs={recentBugs} showReporter showDeveloper />
      </div>
    </Layout>
  );
}

export default AdminDashboard;

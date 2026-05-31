import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import BugTable from '../../components/BugTable';
import api from '../../api/axios';
import {
  HiOutlineClipboardDocumentList,
  HiOutlineEnvelopeOpen,
  HiOutlineArrowPath,
  HiOutlineCheckCircle,
} from 'react-icons/hi2';

/**
 * UserDashboard - main dashboard for regular users.
 * Shows bug statistics and recent bugs.
 */
function UserDashboard() {
  const [stats, setStats] = useState({});
  const [recentBugs, setRecentBugs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch stats and bugs in parallel
      const [statsRes, bugsRes] = await Promise.all([
        api.get('/dashboard/user'),
        api.get('/bugs/my'),
      ]);

      setStats(statsRes.data.stats);
      setRecentBugs(bugsRes.data.slice(0, 5)); // Show only 5 most recent
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Dashboard">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={HiOutlineClipboardDocumentList} label="Total Bugs" count={stats.totalBugs || 0} />
        <StatCard icon={HiOutlineEnvelopeOpen} label="Open Bugs" count={stats.openBugs || 0} />
        <StatCard icon={HiOutlineArrowPath} label="In Progress" count={stats.inProgressBugs || 0} />
        <StatCard icon={HiOutlineCheckCircle} label="Resolved" count={stats.resolvedBugs || 0} />
      </div>

      {/* Recent Bugs */}
      <div className="bg-white rounded-lg border border-zinc-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-150 bg-zinc-50/20">
          <h3 className="text-sm font-semibold text-zinc-900">Recent Bugs</h3>
        </div>
        <BugTable bugs={recentBugs} />
      </div>
    </Layout>
  );
}

export default UserDashboard;

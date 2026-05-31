import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { HiOutlineTrash } from 'react-icons/hi2';

/**
 * ManageUsers - admin page for managing users.
 * Allows changing user roles and deleting users.
 */
function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Toggle user role between USER and ADMIN
  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.put(`/users/${userId}/role`, { role: newRole });
      toast.success('Role updated successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update role');
    }
  };

  // Delete a user
  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete "${userName}"?`)) return;

    try {
      await api.delete(`/users/${userId}`);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete user');
    }
  };

  if (loading) {
    return (
      <Layout title="Manage Users">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-zinc-900 border-t-transparent"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Manage Users">
      <div className="bg-white rounded-lg border border-zinc-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-150 bg-zinc-50/20">
          <h3 className="text-sm font-semibold text-zinc-900">
            All Users ({users.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/40">
                <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">ID</th>
                <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Name</th>
                <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Email</th>
                <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Role</th>
                <th className="text-left py-3 px-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100/70">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="py-3 px-5 text-sm text-zinc-400">#{user.id}</td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-zinc-50 border border-zinc-200/60 rounded-full flex items-center justify-center">
                        <span className="text-[10px] font-semibold text-zinc-600">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-zinc-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-5 text-sm text-zinc-500">{user.email}</td>
                  <td className="py-3 px-5">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className={`px-2 py-0.5 border rounded text-[10px] font-bold uppercase tracking-wider bg-white ${
                        user.role === 'ADMIN'
                          ? 'border-purple-200 text-purple-700 bg-purple-50/40'
                          : 'border-zinc-200 text-zinc-500 bg-zinc-50'
                      }`}
                    >
                      <option value="USER">USER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td className="py-3 px-5">
                    <button
                      onClick={() => handleDelete(user.id, user.name)}
                      className="p-1 text-zinc-450 hover:text-red-650 transition-colors"
                      title="Delete User"
                    >
                      <HiOutlineTrash className="text-lg" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

export default ManageUsers;

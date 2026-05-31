import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { HiOutlineBugAnt } from 'react-icons/hi2';

/**
 * LoginPage - user login form.
 * On success, stores JWT and redirects to appropriate dashboard.
 */
function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data);
      toast.success('Login successful!');

      // Redirect based on role
      if (response.data.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-11 h-11 bg-zinc-950 rounded border border-zinc-900 mb-3 shadow-sm">
            <HiOutlineBugAnt className="text-white text-lg" />
          </div>
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Welcome back</h1>
          <p className="text-xs text-zinc-400 mt-1">Sign in to your BugTracker workspace</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg border border-zinc-200/80 p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950"
                placeholder="you@workspace.com"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-200 rounded text-sm focus:border-zinc-950"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-950 text-white py-2 rounded text-sm font-semibold hover:bg-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-2"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-450 mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-zinc-950 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="mt-5 bg-zinc-50 border border-zinc-200/50 rounded p-4">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Demo Credentials</p>
          <div className="space-y-1 text-xs text-zinc-500 font-medium">
            <p><strong className="text-zinc-700">Admin:</strong> admin@bugtracker.com / admin123</p>
            <p><strong className="text-zinc-700">User:</strong> alice@bugtracker.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

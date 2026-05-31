import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/user/UserDashboard';
import ReportBug from './pages/user/ReportBug';
import MyBugs from './pages/user/MyBugs';
import BugDetails from './pages/user/BugDetails';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBugs from './pages/admin/ManageBugs';
import ManageUsers from './pages/admin/ManageUsers';

/**
 * HomeRedirect - redirects "/" to the correct dashboard based on role.
 */
function HomeRedirect() {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isAdmin) return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/user/dashboard" replace />;
}

/**
 * App - main application component with routing.
 */
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#111827',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Home redirect */}
          <Route path="/" element={<HomeRedirect />} />

          {/* User Routes */}
          <Route path="/user/dashboard" element={
            <ProtectedRoute requiredRole="USER">
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/user/report-bug" element={
            <ProtectedRoute requiredRole="USER">
              <ReportBug />
            </ProtectedRoute>
          } />
          <Route path="/user/my-bugs" element={
            <ProtectedRoute requiredRole="USER">
              <MyBugs />
            </ProtectedRoute>
          } />

          {/* Bug Details - accessible by both roles */}
          <Route path="/bugs/:id" element={
            <ProtectedRoute>
              <BugDetails />
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/manage-bugs" element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageBugs />
            </ProtectedRoute>
          } />
          <Route path="/admin/manage-users" element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageUsers />
            </ProtectedRoute>
          } />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

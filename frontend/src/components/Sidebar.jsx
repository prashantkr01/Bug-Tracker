import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineHome,
  HiOutlineBugAnt,
  HiOutlinePlusCircle,
  HiOutlineClipboardDocumentList,
  HiOutlineUsers,
  HiOutlineArrowRightOnRectangle,
} from 'react-icons/hi2';

/**
 * Sidebar - navigation sidebar that changes based on user role.
 * Shows different menu items for USER and ADMIN roles.
 */
function Sidebar() {
  const { user, logout, isAdmin } = useAuth();

  // Navigation links based on role
  const userLinks = [
    { to: '/user/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
    { to: '/user/report-bug', icon: HiOutlinePlusCircle, label: 'Report Bug' },
    { to: '/user/my-bugs', icon: HiOutlineBugAnt, label: 'My Bugs' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
    { to: '/admin/manage-bugs', icon: HiOutlineClipboardDocumentList, label: 'Manage Bugs' },
    { to: '/admin/manage-users', icon: HiOutlineUsers, label: 'Manage Users' },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-zinc-200/60 flex flex-col z-30">
      {/* Logo / Brand */}
      <div className="p-6 border-b border-zinc-150">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-zinc-250 bg-zinc-950 rounded flex items-center justify-center">
            <HiOutlineBugAnt className="text-white text-base" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-zinc-900 tracking-tight">BugTracker</h1>
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Workspace</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded text-sm font-medium transition-all ${
                isActive
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'text-zinc-500 hover:bg-zinc-55 hover:text-zinc-900'
              }`
            }
          >
            <link.icon className="text-lg" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-zinc-150">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 bg-zinc-50 border border-zinc-200 rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-zinc-700">
              {user?.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-zinc-900 truncate">{user?.name}</p>
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-2 rounded text-sm font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
        >
          <HiOutlineArrowRightOnRectangle className="text-lg" />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

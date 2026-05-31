import { useAuth } from '../context/AuthContext';

/**
 * Navbar - top navigation bar showing page title and user info.
 */
function Navbar({ title }) {
  const { user, isAdmin } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-zinc-200/60 flex items-center justify-between px-8 sticky top-0 z-20">
      <h2 className="text-base font-semibold text-zinc-900 tracking-tight">{title}</h2>
      <div className="flex items-center gap-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase ${
          isAdmin
            ? 'bg-purple-50/40 text-purple-700 border border-purple-200/50'
            : 'bg-zinc-50 text-zinc-500 border border-zinc-200/60'
        }`}>
          {user?.role}
        </span>
        <span className="text-sm font-medium text-zinc-650">{user?.name}</span>
      </div>
    </header>
  );
}

export default Navbar;

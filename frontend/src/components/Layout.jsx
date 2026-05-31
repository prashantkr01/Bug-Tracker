import Sidebar from './Sidebar';
import Navbar from './Navbar';

/**
 * Layout - page wrapper with sidebar and navbar.
 * All authenticated pages use this layout.
 */
function Layout({ children, title }) {
  return (
    <div className="flex min-h-screen bg-zinc-50/20">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <Navbar title={title} />
        <main className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;

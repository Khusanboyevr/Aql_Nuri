import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import useAdminStore from '../store/adminStore';
import { 
  BarChart3, 
  BookOpen, 
  Package, 
  LogOut, 
  Search, 
  Bell, 
  User as UserIcon,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

export default function AdminLayout() {
  const { user, logout, restoreUser } = useAdminStore();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    restoreUser();
  }, [restoreUser]);

  useEffect(() => {
    const stored = localStorage.getItem('admin_user');
    if (!stored && pathname !== '/login') {
      navigate('/login');
    }
  }, [user, navigate, pathname]);

  const menuItems = [
    { title: 'Dashboard', icon: BarChart3, href: '/admin/dashboard' },
    { title: 'Kitoblar', icon: BookOpen, href: '/admin/books' },
    { title: 'Buyurtmalar', icon: Package, href: '/admin/orders' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user && pathname !== '/login') return null;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-slate-200 transition-transform lg:static lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center border-b border-slate-100 px-6">
          <BookOpen className="text-blue-600" size={24} />
          <span className="ml-3 text-xl font-bold tracking-tight">KitobUz</span>
          <button className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                pathname === item.href 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} className="mr-3" />
              {item.title}
              {pathname === item.href && <ChevronRight size={16} className="ml-auto" />}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-64 border-t border-slate-100 p-4">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8 sticky top-0 z-30">
          <div className="flex flex-1 items-center">
            <button className="mr-4 lg:hidden text-slate-500" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="relative w-full max-w-md hidden sm:block">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Qidirish..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="ml-4 flex items-center space-x-4">
            <button className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">{user?.name || 'Admin'}</p>
                <p className="text-xs text-slate-500 mt-1">Sobiq Admin</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 border border-slate-200">
                <UserIcon size={20} className="text-slate-500" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

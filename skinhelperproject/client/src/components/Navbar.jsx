import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Droplets, Home, ClipboardList, Package, Calendar, Sun, Settings, LogOut, Search } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'Skin Test', path: '/skin-test', icon: <Search className="w-5 h-5" /> },
    { name: 'Routines', path: '/routine', icon: <ClipboardList className="w-5 h-5" /> },
    { name: 'Products', path: '/products', icon: <Package className="w-5 h-5" /> },
    { name: 'Weather', path: '/weather', icon: <Sun className="w-5 h-5" /> },
    { name: 'Progress', path: '/progress', icon: <Calendar className="w-5 h-5" /> },
  ];

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 h-screen w-64 glass-card border-r border-white/40 m-4 flex flex-col z-50 rounded-2xl overflow-hidden shadow-2xl bg-white/80">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary-500 p-2 rounded-xl text-white shadow-md">
          <Droplets className="w-6 h-6" />
        </div>
        <span className="font-bold text-xl text-slate-800 tracking-tight">SkinHelper</span>
      </div>

      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary-50 text-primary-600 font-medium shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-primary-500'
              }`}
            >
              <div className={`${isActive ? 'text-primary-500' : 'text-slate-400'}`}>
                {item.icon}
              </div>
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-medium text-slate-800 truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{user.skinType || 'Unknown'} Skin</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

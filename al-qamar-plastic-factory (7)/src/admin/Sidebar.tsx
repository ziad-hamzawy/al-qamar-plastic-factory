import { Link, useLocation, useNavigate } from 'react-router-dom';
import { localDb } from '../services/localDb';
import { LayoutDashboard, Hammer, Store, LogOut, X, Users, Settings as SettingsIcon } from 'lucide-react';

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      localDb.logout();
      navigate('/admin-login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
    { name: 'Factory Services', path: '/admin-dashboard/services', icon: Hammer },
    { name: 'Product Catalog', path: '/admin-dashboard/store', icon: Store },
    { name: 'Inquiries', path: '/admin-dashboard/users', icon: Users },
    { name: 'Settings', path: '/admin-dashboard/settings', icon: SettingsIcon },
  ];

  return (
    <div className="h-full bg-[#1a1a1a] text-white flex flex-col p-6">
      <div className="flex items-center justify-between mb-12">
        <Link to="/" className="font-bold text-xl no-underline flex items-center gap-2">
          <span className="text-[#d97706]">ALQamar</span>
          <span className="text-white">Factory</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex-grow space-y-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all no-underline ${
                isActive 
                  ? 'bg-[#d97706] text-white shadow-lg shadow-orange-900/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-bold">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-4 px-4 py-3.5 rounded-2xl text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-all font-bold"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
}

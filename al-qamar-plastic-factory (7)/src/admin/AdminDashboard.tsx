import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu, User, Bell } from 'lucide-react';
import { localDb } from '../services/localDb';

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const currentUser = localDb.getCurrentUser();

  return (
    <div className="min-h-screen bg-[#fdfdfd] flex flex-col lg:flex-row">
      <div className="flex flex-grow">
        {/* Sidebar - Desktop */}
      <aside className="hidden lg:block w-72 h-screen sticky top-0 border-r border-gray-100">
        <Sidebar />
      </aside>

      {/* Sidebar - Mobile Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-[#1a1a1a] shadow-2xl">
            <Sidebar onClose={() => setIsSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold text-[#1a1a1a] hidden sm:block">Admin Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 text-gray-400 hover:bg-gray-50 rounded-xl transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-gray-100 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#1a1a1a]">{currentUser?.email?.split('@')[0] || 'Admin'}</p>
                <p className="text-[10px] font-bold text-[#d97706] uppercase tracking-widest">Administrator</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-[#d97706] shadow-inner">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="p-6 lg:p-10 flex-grow">
          <Outlet />
        </div>
      </main>
    </div>
  </div>
);
}

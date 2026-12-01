import { useState, useEffect } from 'react';
import { localDb, subscribeToCollection } from '../services/localDb';
import { motion } from 'motion/react';
import { Hammer, Store, Users, TrendingUp, ArrowUpRight, Clock } from 'lucide-react';

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    services: 0,
    products: 0,
    users: 0,
    recentActivity: [] as any[]
  });

  useEffect(() => {
    const updateStats = () => {
      setStats(prev => ({
        ...prev,
        services: localDb.getServices().length,
        products: localDb.getProducts().length,
        users: localDb.getUsers().length
      }));
    };

    updateStats();

    const unsubServices = subscribeToCollection('services', updateStats);
    const unsubProducts = subscribeToCollection('products', updateStats);
    const unsubUsers = subscribeToCollection('users', updateStats);

    return () => {
      unsubServices();
      unsubProducts();
      unsubUsers();
    };
  }, []);

  const cards = [
    { name: 'Active Services', value: stats.services, icon: Hammer, color: 'bg-blue-50 text-blue-600', trend: '+12%' },
    { name: 'Total Products', value: stats.products, icon: Store, color: 'bg-orange-50 text-[#d97706]', trend: '+5%' },
    { name: 'Total Inquiries', value: stats.users, icon: Users, color: 'bg-green-50 text-green-600', trend: '+2%' },
    { name: 'Annual Growth', value: '24%', icon: TrendingUp, color: 'bg-purple-50 text-purple-600', trend: '+8%' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2 tracking-tight">Welcome back, Admin!</h1>
          <p className="text-gray-500">Here's what's happening with your factory today.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
            <Clock size={20} />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last Update</p>
            <p className="text-sm font-bold text-[#1a1a1a]">Today, 10:45 AM</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <Icon size={28} />
                </div>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-lg text-xs font-bold">
                  <ArrowUpRight size={14} />
                  <span>{card.trend}</span>
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium mb-1">{card.name}</h3>
              <p className="text-3xl font-bold text-[#1a1a1a] tracking-tight">{card.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-[#1a1a1a] mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-start gap-4 pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#d97706] shrink-0">
                  <Hammer size={18} />
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-bold text-[#1a1a1a]">New service updated</p>
                  <p className="text-xs text-gray-500 mt-1">"Agricultural Greenhouse Film" specifications were updated.</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-[#d97706] mb-6">
            <TrendingUp size={40} />
          </div>
          <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">Performance Analytics</h3>
          <p className="text-gray-500 text-sm max-w-xs mb-8">Detailed analytics and reports will be available soon as your business grows.</p>
          <button className="bg-[#1a1a1a] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#d97706] transition-all shadow-lg active:scale-95">
            View Full Report
          </button>
        </div>
      </div>
    </div>
  );
}

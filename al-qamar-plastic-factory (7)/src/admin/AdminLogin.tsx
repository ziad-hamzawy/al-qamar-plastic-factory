import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { localDb } from '../services/localDb';
import { motion } from 'motion/react';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('mohamed.abdullah0x@gmail.com');
  const [password, setPassword] = useState('test1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        await localDb.register(email, password);
        navigate('/admin-dashboard');
      } else {
        await localDb.login(email, password);
        navigate('/admin-dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#d97706] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-100">
            <LogIn className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">{isSignUp ? 'Create Admin Account' : 'Admin Login'}</h1>
          <p className="text-gray-400 text-sm mt-1">ALQamar Factory Dashboard</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          <div>
            <div className="flex justify-end mb-1.5">
              <label className="text-sm font-semibold text-[#4b5563]">Email Address</label>
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] focus:border-transparent transition-all text-gray-600"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-end mb-1.5">
              <label className="text-sm font-semibold text-[#4b5563]">Password</label>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] focus:border-transparent transition-all text-gray-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#111827] text-white py-4 rounded-xl font-bold hover:bg-[#1f2937] transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:pointer-events-none mt-2"
          >
            {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Login to Dashboard'}
          </button>

          <div className="text-center pt-6">
            <button
               type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm font-bold text-[#d97706] hover:text-[#b45309] transition-colors"
            >
              {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const { i18n } = useTranslation();

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={`fixed top-10 ${i18n.language === 'ar' ? 'left-6 md:left-10' : 'right-6 md:right-10'} z-[9999] flex flex-col gap-3 pointer-events-none items-end`}>
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: i18n.language === 'ar' ? -50 : 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, x: i18n.language === 'ar' ? -20 : 20, transition: { duration: 0.2 } }}
              className={`
                flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md border pointer-events-auto max-w-xs
                ${toast.type === 'success' ? 'bg-white/95 border-green-100 text-green-700' : ''}
                ${toast.type === 'error' ? 'bg-white/95 border-red-100 text-red-700' : ''}
                ${toast.type === 'info' ? 'bg-white/95 border-blue-100 text-blue-700' : ''}
              `}
            >
              <div className="flex-shrink-0">
                {toast.type === 'success' && <CheckCircle size={18} />}
                {toast.type === 'error' && <XCircle size={18} />}
                {toast.type === 'info' && <Info size={18} />}
              </div>
              <span className="font-bold text-xs tracking-tight">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

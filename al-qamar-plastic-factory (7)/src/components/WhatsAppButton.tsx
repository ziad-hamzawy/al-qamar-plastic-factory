import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function WhatsAppButton() {
  const { t } = useTranslation();
  const phoneNumber = '201050001968'; 
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <div className="fixed bottom-4 right-[5px] z-[9999] flex flex-col items-end pointer-events-none">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg transition-all pointer-events-auto group relative"
        aria-label={t('whatsapp.chat')}
      >
        <MessageCircle size={36} fill="currentColor" />
        <span className="absolute -inset-1 rounded-full border-2 border-[#25D366] animate-ping opacity-25"></span>
      </motion.a>
    </div>
  );
}

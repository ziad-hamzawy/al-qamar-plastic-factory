import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden" id="faq">
      <div className="w-[97%] max-w-[1600px] mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#d97706] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-6 tracking-tight">
            {t('faq.title')}
          </h2>
          <div className="h-1.5 w-24 bg-[#d97706] mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
            {t('faq.subtitle')}
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isAr ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={`w-full text-start p-6 rounded-2xl flex items-center justify-between transition-all duration-300 border-2 ${
                  openIndex === index 
                    ? 'bg-[#1a1a1a] border-[#1a1a1a] text-white shadow-xl scale-[1.01]' 
                    : 'bg-gray-50 border-gray-100 text-[#1a1a1a] hover:border-[#d97706]/30 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg transition-colors duration-300 ${
                    openIndex === index ? 'bg-[#d97706] text-white' : 'bg-white text-[#d97706] border border-gray-100'
                  }`}>
                    <HelpCircle size={24} />
                  </div>
                  <span className="text-lg md:text-xl font-bold leading-tight">
                    {faq.q}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className={`${openIndex === index ? 'text-[#d97706]' : 'text-gray-400'}`}
                >
                  <ChevronDown size={28} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 text-gray-600 text-lg leading-relaxed border-x-2 border-b-2 border-gray-50 rounded-b-2xl bg-white shadow-inner">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

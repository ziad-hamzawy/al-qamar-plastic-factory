import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Country {
  name: string;
  code: string;
}

export default function ExportCountries() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [startIndex, setStartIndex] = useState(0);
  const [displayCount, setDisplayCount] = useState(5);
  
  const countries = t('about.export_countries.items', { returnObjects: true }) as Country[];

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) {
        setDisplayCount(1);
      } else if (window.innerWidth < 1280) {
        setDisplayCount(2);
      } else {
        setDisplayCount(5);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  // Adjust start index if it exceeds the new bounds
  useEffect(() => {
    const maxIdx = Math.max(0, countries.length - displayCount);
    if (startIndex > maxIdx) {
      setStartIndex(maxIdx);
    }
  }, [displayCount, countries.length]);

  const maxIndex = Math.max(0, countries.length - displayCount);

  const next = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const visibleCountries = countries.slice(startIndex, startIndex + displayCount);

  return (
    <section className="py-24 bg-[#fdfdfd] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-24 lg:px-32 relative">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20 md:mb-24"
        >
          <span className="text-[#d97706] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            {isAr ? 'رواد التصدير' : 'Export Leaders'}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-6 tracking-tight uppercase">
            {t('about.export_countries.title')}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium italic">
            {t('about.export_countries.subtitle')}
          </p>
        </motion.div>

        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute top-[40%] -left-8 md:-left-20 lg:-left-24 -translate-y-1/2 z-20">
            <button 
              onClick={isAr ? next : prev}
              className="p-3 md:p-5 rounded-full bg-white shadow-2xl text-[#1a1a1a] hover:bg-[#d97706] hover:text-white transition-all transform hover:scale-110 active:scale-95 border border-gray-100 flex items-center justify-center group/btn"
              aria-label="Previous"
            >
              <ChevronLeft size={window.innerWidth < 768 ? 24 : 36} className="group-hover/btn:-translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="absolute top-[40%] -right-8 md:-right-20 lg:-right-24 -translate-y-1/2 z-20">
            <button 
              onClick={isAr ? prev : next}
              className="p-3 md:p-5 rounded-full bg-white shadow-2xl text-[#1a1a1a] hover:bg-[#d97706] hover:text-white transition-all transform hover:scale-110 active:scale-95 border border-gray-100 flex items-center justify-center group/btn"
              aria-label="Next"
            >
              <ChevronRight size={window.innerWidth < 768 ? 24 : 36} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Items Container */}
          <div className="px-2 md:px-0">
            <div className={`grid gap-12 md:gap-20 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-5 justify-center items-center`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleCountries.map((country, idx) => (
                  <motion.div
                    key={`${country.code}-${startIndex + idx}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ 
                      duration: 0.4, 
                      ease: "easeInOut"
                    }}
                    whileHover={{ y: -15 }}
                    className="flex flex-col items-center group cursor-default mx-auto"
                  >
                    <div className="relative mb-10">
                      <div className="absolute inset-0 bg-orange-100 rounded-full scale-0 group-hover:scale-125 transition-transform duration-500 opacity-20"></div>
                      <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-white relative z-10 transform group-hover:rotate-6 transition-transform duration-500 flex items-center justify-center">
                        <img 
                          src={`https://flagcdn.com/w640/${country.code.toLowerCase()}.png`}
                          alt={country.name}
                          className="w-full h-full object-cover scale-110"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-[0.1em] group-hover:text-[#d97706] transition-colors text-center px-4">
                      {country.name}
                    </h3>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

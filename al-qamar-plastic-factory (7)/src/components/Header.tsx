import { useState } from 'react';
import { Languages, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import logo from '../Asstes/foler/logo.jpg';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const getLinkClass = (path: string) => {
    const isActive = currentPath === path;
    return `no-underline transition-colors font-bold relative pb-1 active:text-[#d97706] flex items-center justify-center ${
      isActive 
        ? 'text-[#d97706] border-b-2 border-[#d97706]' 
        : 'text-white hover:text-[#d97706]'
    }`;
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.store'), path: '/products' },
    { name: t('nav.services'), path: '/services' },
    { name: i18n.language === 'ar' ? 'المفضلة' : 'Favorites', path: '/favorites' },
    { name: t('nav.about'), path: '/about' },
  ];

  return (
    <header className="bg-[#3d2b1f] text-white px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
      {/* Brand/Logo - Right side (Arabic) / Left side (English) */}
      <Link to="/" className="flex items-center shrink-0">
        <img 
          src={logo} 
          alt={i18n.language === 'ar' ? 'مصنع القمر' : 'ALQamar Factory'} 
          className="h-10 md:h-12 w-auto object-contain"
        />
      </Link>

      {/* Navigation - Middle (Desktop) */}
      <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
        {navLinks.map((link) => (
          <Link key={link.path} to={link.path} className={getLinkClass(link.path)}>
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Actions - Left side (Desktop) */}
      <div className="hidden lg:flex items-center gap-6 xl:gap-8">
        <div 
          onClick={toggleLanguage}
          className="flex items-center gap-2 cursor-pointer hover:text-[#d97706] transition-colors group"
        >
          <Languages size={20} className="group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">{i18n.language === 'ar' ? 'English' : 'العربية'}</span>
        </div>
        <button className="bg-[#d97706] hover:bg-[#c2410c] text-white px-8 py-2.5 rounded-[100px] font-bold text-base shadow-lg transition-all active:bg-[#9a3412] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#d97706] focus:ring-offset-2 focus:ring-offset-[#3d2b1f]">
          {t('nav.contact')}
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden flex items-center gap-4">
        <div 
          onClick={toggleLanguage}
          className="flex items-center gap-1 cursor-pointer hover:text-[#d97706] transition-colors"
        >
          <Languages size={20} />
          <span className="text-xs font-medium">{i18n.language === 'ar' ? 'EN' : 'AR'}</span>
        </div>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white hover:text-[#d97706] transition-colors p-1"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#3d2b1f] border-t border-white/10 shadow-xl lg:hidden overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-bold no-underline py-2 border-b border-white/5 flex items-center gap-2 ${
                    currentPath === link.path ? 'text-[#d97706]' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-4">
                <button className="w-full bg-[#d97706] hover:bg-[#c2410c] text-white py-4 rounded-[100px] font-bold text-lg shadow-lg active:scale-95 transition-all">
                  {t('nav.contact')}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

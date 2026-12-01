import { Phone, Mail, MapPin, Twitter, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import logo from '../Asstes/foler/logo.jpg'

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Column 1: About */}
          <div className={`flex flex-col ${isAr ? 'items-start' : 'items-start'}`}>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logo} 
                alt="Logo" 
                className="h-10 w-auto f object-contain"
              />
              <h2 className="text-2xl font-bold tracking-tight">{t('footer.about_title')}</h2>
            </div>
            <p className={`text-gray-400 text-sm leading-relaxed mb-8 ${isAr ? 'text-right' : 'text-left'} max-w-xs`}>
              {t('footer.about_desc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#d97706] transition-all hover:-translate-y-1 active:scale-95">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#d97706] transition-all hover:-translate-y-1 active:scale-95">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#d97706] transition-all hover:-translate-y-1 active:scale-95">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={isAr ? 'md:pr-8' : 'md:pl-8'}>
            <h3 className="text-lg font-bold mb-8 relative inline-block text-[#d97706]">
              {t('footer.quick_links')}
              <span className={`absolute -bottom-2 ${isAr ? 'right-0' : 'left-0'} w-8 h-1 bg-[#d97706] rounded-full`}></span>
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('nav.home')}</Link></li>
              <li><Link to="/products" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('nav.store')}</Link></li>
              <li><Link to="/about" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('nav.about')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className={isAr ? 'md:pr-8' : 'md:pl-8'}>
            <h3 className="text-lg font-bold mb-8 relative inline-block text-[#d97706]">
              {t('footer.our_services')}
              <span className={`absolute -bottom-2 ${isAr ? 'right-0' : 'left-0'} w-8 h-1 bg-[#d97706] rounded-full`}></span>
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/products/mosque" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('products.categories.mosque')}</Link></li>
              <li><Link to="/products/residential" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('products.categories.residential')}</Link></li>
              <li><Link to="/products/trips" className="no-underline hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#d97706] transition-colors"></span> {t('products.categories.trips')}</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-lg font-bold mb-8 relative inline-block text-[#d97706]">
              {t('footer.contact_us')}
              <span className={`absolute -bottom-2 ${isAr ? 'right-0' : 'left-0'} w-8 h-1 bg-[#d97706] rounded-full`}></span>
            </h3>
            <ul className="space-y-6 text-gray-400 text-sm">
              <li className="flex items-center gap-4 justify-start group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#d97706]/20 transition-colors">
                  <Phone size={18} className="text-[#d97706]" />
                </div>
                <span dir="ltr" className="group-hover:text-white transition-colors">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center gap-4 justify-start group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#d97706]/20 transition-colors">
                  <Mail size={18} className="text-[#d97706]" />
                </div>
                <span className="group-hover:text-white transition-colors">{t('footer.email')}</span>
              </li>
              <li className="flex items-center gap-4 justify-start group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#d97706]/20 transition-colors">
                  <MapPin size={18} className="text-[#d97706]" />
                </div>
                <span className="group-hover:text-white transition-colors">{t('footer.address')}</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            {t('footer.rights')}
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link to="/admin-login" className="hover:text-white transition-colors no-underline">Admin</Link>
            <Link to="/privacy" className="hover:text-white transition-colors no-underline">{t('footer.privacy')}</Link>
            <a href="#" className="hover:text-white transition-colors no-underline">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

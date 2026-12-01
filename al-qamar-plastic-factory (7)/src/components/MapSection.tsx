import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';


export default function MapSection() {
  const { t } = useTranslation();
  const { settings } = useSettings();
  
  // Location: ١٢ شارع السويدي شبرا الخيمة اول القليوبية مصر
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3450.649246063602!2d31.26083755493164!3d30.132848739624023!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14586b006320c435%3A0xfd2ad456c48c2e14!2z2YXYtdmG2Lkg2KfZhNmC2YXYsSDZhNi12YbYp9i52Kkg2KfZhNit2LXZitixINin2YTYqNmE2KfYs9iq2YrZgyDZiNin2YTYqti12K_Zitix!5e0!3m2!1sen!2seg!4v1777894461633!5m2!1sen!2seg";
  const externalLink = "https://maps.app.goo.gl/fd2ad456c48c2e14"; // Derived from the CID in the embed URL



  return (
    <section className="bg-white">
      {/* Banner Title */}
    

      <div className="max-w-7xl mx-auto px-4 py-20">

        {/* Map Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl shadow-gray-200 border border-gray-100"
        >
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t('map.title')}
          ></iframe>
        </motion.div>

        {/* External Link */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a 
            href={externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d97706] font-bold hover:text-[#c2410c] transition-colors text-lg"
          >
            {t('map.view_on_google')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

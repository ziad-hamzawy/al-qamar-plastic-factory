import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../context/SettingsContext';
import bgVideo from '../Asstes/foler/bgVideo.mp4'

export default function Hero() {
  const { t } = useTranslation();
  const { settings } = useSettings();

  const videoUrl = "/assets/videos/hero-bg.mp4";

  return (
    <section className="h-screen w-full relative overflow-hidden">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative h-full z-10 flex flex-col justify-center items-center text-center text-white px-6">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-black mb-4 text-3xl md:text-5xl lg:text-6xl drop-shadow-xl tracking-tight uppercase"
        >
          {t('hero.title')}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-bold mb-6 text-lg md:text-2xl max-w-4xl text-[#d97706]"
        >
          {t('hero.subtitle')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="w-full md:w-3/4 text-base md:text-lg mb-10 max-w-3xl text-gray-300 leading-relaxed font-medium"
        >
          {t('hero.description')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-5 w-full md:w-auto"
        >
          <a
            href="https://wa.me/201050001968"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25d366] text-white px-10 py-4 text-lg md:text-xl font-bold flex items-center justify-center gap-3 rounded-2xl shadow-xl shadow-green-900/20 transition-all hover:bg-[#128c7e] hover:scale-105 active:scale-95 group"
          >
            <MessageCircle
              size={24}
              className="group-hover:rotate-12 transition-transform"
            />
            {t('hero.cta_whatsapp')}
          </a>

          <a
            href="tel:01050001968"
            className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black px-10 py-4 text-lg md:text-xl font-bold flex items-center justify-center gap-3 rounded-2xl shadow-xl transition-all active:scale-95"
          >
            <Phone size={24} />
            {t('hero.cta_call')}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
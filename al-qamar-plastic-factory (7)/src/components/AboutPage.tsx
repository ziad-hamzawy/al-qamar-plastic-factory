import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import aboutImg from '../Asstes/foler/worker.png';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const specializationsKeys = [
    'bedrooms',
    'wardrobes',
    'kitchens',
    'doors',
    'ikea',
    'parquet'
  ];

  const locations = t('about.locations.items', {
    returnObjects: true
  });

  return (
    <main className="bg-white min-h-screen">

      {/* Header Section - FIXED IMAGE QUALITY */}
      <header className="relative py-20 md:py-60 text-center px-4 overflow-hidden">

        {/* IMAGE (CLEAR & SHARP) */}
        <img
          src={aboutImg}
          alt="About Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            {t('about.title')}
          </h1>

          <p className="text-lg md:text-xl text-[#d97706] font-medium">
            {t('about.subtitle')}
          </p>
        </motion.div>
      </header>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-gray-50 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#d97706] mb-8">
            {t('about.welcome')}
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed md:text-xl">
            {t('about.intro')}
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: isAr ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={isAr ? 'text-right' : 'text-left'}
          >
            <h2 className="text-3xl font-bold mb-6 text-[#1a1a1a]">
              {t('about.story_title')}
            </h2>

            <p className="text-gray-600 text-lg">
              {t('about.story_desc')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isAr ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#3d2b1f] text-white p-8 md:p-12 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-6">
              {t('about.why_us')}
            </h3>

            <ul className="space-y-4">
              {(t('about.reasons', { returnObjects: true }) as string[]).map((reason, idx) => (
                <li key={idx} className="flex gap-3">
                  <CheckCircle2 className="text-[#d97706]" />
                  {reason}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 text-white text-center bg-[#d97706] px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('about.cta_title')}
          </h2>

          <p className="text-xl opacity-80 mb-10">
            {t('about.cta_subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">

            <a
              href="tel:01050001968"
              className="bg-white text-[#3d2b1f] px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2"
            >
              <Phone size={24} />
              {t('about.call_now')}
            </a>

            <a
              href="https://wa.me/201050001968"
              className="bg-[#25D366] text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              {t('about.whatsapp_now')}
            </a>

          </div>
        </motion.div>
      </section>

    </main>
  );
}
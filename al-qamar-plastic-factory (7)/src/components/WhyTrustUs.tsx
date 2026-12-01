import { ShieldCheck, Award, Truck, Headphones } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const featuresData = [
  { key: 'quality', icon: ShieldCheck },
  { key: 'experience', icon: Award },
  { key: 'speed', icon: Truck },
  { key: 'support', icon: Headphones },
];

export default function WhyTrustUs() {
  const { t } = useTranslation();

  return (
    <section 
      className="relative py-20 text-white bg-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold inline-block relative">
            {t('why_trust_us.title')}
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {featuresData.map((feature, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-[#d97706] mb-6 bg-white/5">
                <feature.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{t(`why_trust_us.features.${feature.key}.title`)}</h3>
              <p className="text-gray-300 text-sm leading-relaxed max-w-[250px]">
                {t(`why_trust_us.features.${feature.key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

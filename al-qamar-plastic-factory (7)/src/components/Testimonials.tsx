import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const testimonialsData = [
  { key: 'professionalism' },
  { key: 'restaurant' },
  { key: 'office' },
];

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 bg-[#fdfdfd]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-[#1a1a1a] inline-block relative">
            {t('testimonials.title')}
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#f8f9fa] p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[250px]"
            >
              {/* Quote Icon Background */}
              <div className={`absolute top-4 ${isAr ? 'right-4' : 'left-4'} text-gray-200/50`}>
                <Quote size={64} fill="currentColor" />
              </div>

              <div className="relative z-10">
                {/* Stars */}
                <div className={`flex gap-1 mb-6 ${isAr ? 'justify-start' : 'justify-start'}`}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className={`text-[#1a1a1a] leading-relaxed text-sm mb-8 ${isAr ? 'text-right' : 'text-left'}`}>
                  "{t(`testimonials.items.${testimonial.key}.text`)}"
                </p>
              </div>

              {/* Author */}
              <div className={`border-t border-gray-200 pt-4 flex ${isAr ? 'justify-end' : 'justify-start'}`}>
                <span className="text-gray-400 text-xs font-medium">{t(`testimonials.items.${testimonial.key}.author`)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

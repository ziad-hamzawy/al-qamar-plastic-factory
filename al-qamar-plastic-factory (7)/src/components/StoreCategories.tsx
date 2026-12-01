import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const categoriesData = [
  { key: 'mosque', image: 'https://images.unsplash.com/photo-1597935216744-805ab59ef6bd?q=80&w=800&auto=format&fit=crop' },
  { key: 'residential', image: 'https://images.unsplash.com/photo-1590483734724-383b85ad92e0?q=80&w=800&auto=format&fit=crop' },
  { key: 'trips', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop' },
];

export default function StoreCategories() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6"
        >
          <div className={isAr ? 'text-right' : 'text-left'}>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-2">{t('products.title')}</h2>
            <p className="text-gray-500">{t('products.subtitle')}</p>
          </div>
          <Link 
            to="/products" 
            className="bg-[#c2410c] hover:bg-[#9a3412] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#c2410c]/20 transition-all hover:-translate-y-1"
          >
            {t('products.view_all')}
          </Link>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link 
                to={`/products/${category.key}`}
                className="relative block h-80 rounded-[40px] overflow-hidden group cursor-pointer shadow-xl border border-gray-100"
              >
                {/* Background Image */}
                <img 
                  src={category.image} 
                  alt={t(`products.categories.${category.key}`)} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all flex items-end justify-center p-8">
                  <h3 className="text-white text-2xl font-black tracking-tight text-center uppercase leading-tight">
                    {t(`products.categories.${category.key}`)}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

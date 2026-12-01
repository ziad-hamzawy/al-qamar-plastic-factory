import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { localDb, subscribeToCollection } from '../services/localDb';

export default function ProductGrid() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [firestoreProducts, setFirestoreProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = () => {
      setFirestoreProducts(localDb.getProducts());
    };

    fetchProducts();

    const unsubscribe = subscribeToCollection('products', fetchProducts);
    return () => unsubscribe();
  }, []);

  // Filter featured products
  const displayProducts = firestoreProducts.filter(p => p.featured).length > 0 
    ? firestoreProducts.filter(p => p.featured).slice(0, 4)
    : firestoreProducts.slice(0, 4);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex items-center justify-between mb-12"
      >
        <div className={isAr ? 'text-right' : 'text-left'}>
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-2">{t('products.title')}</h2>
          <p className="text-gray-500">{t('products.subtitle')}</p>
        </div>
        <Link to="/products" className="text-[#d97706] flex items-center gap-2 font-semibold no-underline">
          {isAr ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          <span>{t('products.view_all')}</span>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayProducts.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`bg-white rounded-xl overflow-hidden shadow-sm border flex flex-col relative group transition-all duration-300 ${
              product.featured 
                ? 'border-[#d97706]/30 shadow-md ring-1 ring-[#d97706]/10' 
                : 'border-gray-100'
            }`}
          >
            {product.featured && (
              <div className="absolute top-3 left-3 z-10 bg-[#d97706] text-white text-[10px] uppercase font-bold px-2 py-1 rounded-md shadow-sm">
                {t('products.featured_badge')}
              </div>
            )}
            
            <div className="relative h-48 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en)} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="p-5 flex flex-col flex-grow text-center">
              <h3 className={`text-xl font-bold mb-2 transition-colors ${product.featured ? 'text-[#d97706]' : 'text-[#1a1a1a]'}`}>
                {product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en)}
              </h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow">
                {product.isFirestore ? (isAr ? product.description : product.descriptionEn) : (isAr ? product.description.ar : product.description.en)}
              </p>
              
              <div className="flex items-center gap-2">
                <a 
                  href={`https://wa.me/201050001968?text=${encodeURIComponent(isAr ? `أنا مهتم بـ ${product.isFirestore ? product.title : product.title.ar}` : `I am interested in ${product.isFirestore ? product.titleEn : product.title.en}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white p-2.5 rounded-lg hover:bg-[#1ea952] transition-colors shadow-sm active:scale-95"
                >
                  <MessageCircle size={20} />
                </a>
                <Link 
                  to={`/product/${product.id}`}
                  className={`flex-grow py-2.5 rounded-lg font-bold transition-all active:scale-95 shadow-sm ${
                    product.featured 
                      ? 'bg-[#d97706] text-white hover:bg-[#b45309]' 
                      : 'bg-[#1a1a1a] text-white hover:bg-gray-800'
                  }`}
                >
                  {t('products.details')}
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, ArrowLeft, Eye, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { localDb, subscribeToCollection } from '../services/localDb';

import { useToast } from './Toast';

export default function FavoritesPage() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const isAr = i18n.language === 'ar';
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);

  useEffect(() => {
    // Load favorites from localStorage
    try {
      const saved = localStorage.getItem('qamar_favorites');
      if (saved) {
        setFavoriteIds(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error parsing favorites:", e);
      setFavoriteIds([]);
    }

    const fetchProducts = () => {
      setAllProducts(localDb.getProducts());
    };

    fetchProducts();

    const unsubscribe = subscribeToCollection('products', fetchProducts);
    return () => unsubscribe();
  }, []);

  const getProductTitle = (product: any) => {
    if (product.isFirestore) {
      return isAr ? (product.title || '') : (product.titleEn || product.title || '');
    }
    return isAr ? (product.title?.ar || '') : (product.title?.en || '');
  };

  const removeFavorite = (product: any) => {
    const updated = favoriteIds.filter(favId => favId !== product.id);
    setFavoriteIds(updated);
    localStorage.setItem('qamar_favorites', JSON.stringify(updated));
    const title = getProductTitle(product);
    showToast(isAr ? `تمت إزالة ${title} من المفضلة` : `Removed ${title} from favorites`, 'info');
  };

  const favoriteProducts = allProducts.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="bg-[#fdfdfd] min-h-screen pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className={`flex items-center gap-2 text-sm text-gray-400 mb-8 ${isAr ? 'flex-row' : 'flex-row-reverse justify-end'}`}>
          <Link to="/" className="hover:text-[#d97706] transition-colors">{t('store_page.breadcrumb_home')}</Link>
          {isAr ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span className="text-[#d97706] font-medium">{isAr ? 'المفضلة' : 'Favorites'}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`mb-12 text-center md:text-start`}
        >
          <h1 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-6 tracking-tight uppercase">
            {isAr ? 'قائمة المفضلة' : 'My Favorites'}
          </h1>
          <p className="text-gray-500 max-w-2xl text-lg font-medium italic">
            {isAr ? 'المنتجات التي اخترتها بعناية للرجوع إليها لاحقاً.' : 'Products you have carefully selected to revisit later.'}
          </p>
        </motion.div>

        {favoriteProducts.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-50 text-gray-300 mb-6">
              <Heart size={48} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {isAr ? 'المفضلة فارغة' : 'Your Favorites List is Empty'}
            </h3>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto">
              {isAr ? 'تصفح المتجر وأضف المنتجات التي تعجبك لتجدها هنا بسهولة.' : 'Browse the store and add products you like to find them here easily.'}
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#d97706] transition-all transform active:scale-95"
            >
              {isAr ? 'ابدأ التسوق' : 'Start Shopping'}
              {isAr ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {favoriteProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] overflow-hidden shadow-xl border border-gray-100 flex flex-col group p-2 hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden rounded-[32px]">
                  <img
                    src={product.image}
                    alt={getProductTitle(product)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => removeFavorite(product)}
                      className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur shadow-xl text-red-600 flex items-center justify-center hover:bg-white transition-all transform hover:scale-110"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow text-center">
                  <h3 className="text-xl font-black mb-3 text-[#1a1a1a] uppercase tracking-tight">
                    {getProductTitle(product)}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed font-medium capitalize">
                    {t(`products.categories.${product.category}`)}
                  </p>

                  <div className={`flex items-center gap-3 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                    <a
                      href={`https://wa.me/201050001968?text=${isAr ? 'أريد الاستفسار عن' : 'I want to inquire about'}: ${getProductTitle(product)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-grow bg-[#25D366] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-green-50 active:scale-95 flex items-center justify-center"
                    >
                      {isAr ? 'واتساب' : 'WhatsApp'}
                    </a>
                    <Link
                      to={`/product/${product.id}`}
                      className="w-14 h-14 bg-gray-50 text-[#1a1a1a] rounded-2xl flex items-center justify-center hover:bg-[#d97706] hover:text-white transition-all shadow-inner active:scale-95"
                    >
                      <Eye size={24} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle, ArrowRight, ArrowLeft, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { localDb, subscribeToCollection } from '../services/localDb';

const categoriesData = [
  { key: 'mosque', image: 'https://images.unsplash.com/photo-1597935216744-805ab59ef6bd?q=80&w=800&auto=format&fit=crop' },
  { key: 'residential', image: 'https://images.unsplash.com/photo-1590483734724-383b85ad92e0?q=80&w=800&auto=format&fit=crop' },
  { key: 'trips', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop' },
];

import { useToast } from './Toast';

export default function ProductsPage() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const isAr = i18n.language === 'ar';
  const { categoryId } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [firestoreProducts, setFirestoreProducts] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('qamar_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const productsPerPage = 8;

  useEffect(() => {
    localStorage.setItem('qamar_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const fetchProducts = () => {
      const prods = localDb.getProducts();
      setFirestoreProducts(prods);
    };

    fetchProducts();

    const unsubscribe = subscribeToCollection('products', fetchProducts);
    return () => unsubscribe();
  }, []);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  const toggleFavorite = (product: any) => {
    const isAdding = !favorites.includes(product.id);
    const title = product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en);
    
    if (isAdding) {
      setFavorites(prev => [...prev, product.id]);
      showToast(isAr ? `تمت إضافة ${title} للمفضلة` : `Added ${title} to favorites`, 'success');
    } else {
      setFavorites(prev => prev.filter(id => id !== product.id));
      showToast(isAr ? `تمت إزالة ${title} من المفضلة` : `Removed ${title} from favorites`, 'info');
    }
  };

  if (!categoryId) {
    // Render Main Categories View
    return (
      <div className="bg-[#fdfdfd] min-h-screen pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumbs */}
          <nav className={`flex items-center gap-2 text-sm text-gray-500 mb-8 ${isAr ? 'flex-row' : 'flex-row-reverse justify-end'}`}>
            <Link to="/" className="hover:text-[#d97706] transition-colors">{t('store_page.breadcrumb_home')}</Link>
            {isAr ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
            <span className="text-[#d97706] font-medium">{t('nav.store')}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`mb-12 text-center ${isAr ? 'md:text-right' : 'md:text-left'}`}
          >
            <h1 className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-6 tracking-tight">{t('store_page.title')}</h1>
            <p className="text-gray-500 max-w-2xl text-lg leading-relaxed">{t('store_page.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <img
                    src={category.image}
                    alt={t(`products.categories.${category.key}`)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all flex items-end justify-center p-10">
                    <h3 className="text-white text-3xl md:text-4xl font-black tracking-tight text-center uppercase leading-tight">
                      {t(`products.categories.${category.key}`)}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render Products View for a specific category
  const allProducts = firestoreProducts;
  const filteredProducts = allProducts.filter(p => p.category === categoryId);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  return (
    <div className="bg-[#fdfdfd] min-h-screen pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className={`flex items-center gap-2 text-sm text-gray-500 mb-8 ${isAr ? 'flex-row' : 'flex-row-reverse justify-end'}`}>
          <Link to="/" className="hover:text-[#d97706] transition-colors">{t('store_page.breadcrumb_home')}</Link>
          {isAr ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <Link to="/products" className="hover:text-[#d97706] transition-colors">{t('nav.store')}</Link>
          {isAr ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span className="text-[#d97706] font-medium">{t(`products.categories.${categoryId}`)}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`mb-12 text-center ${isAr ? 'md:text-right' : 'md:text-left'}`}
        >
          <h1 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-6 tracking-tight uppercase">
            {t(`products.categories.${categoryId}`)}
          </h1>
        </motion.div>

        {currentProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-lg italic">
            {isAr ? 'لا توجد منتجات في هذا القسم حالياً.' : 'No products available in this category currently.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {currentProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-2"
              >
                <div className="relative h-64 overflow-hidden rounded-[32px]">
                  <img
                    src={product.image}
                    alt={product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  
                  {/* Floating Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <button 
                      onClick={(e) => { e.preventDefault(); toggleFavorite(product); }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-white shadow-lg ${favorites.includes(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                    >
                      <Heart size={20} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                    </button>
                    <Link 
                      to={`/product/${product.id}`}
                      className="w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-lg text-gray-400 hover:text-[#d97706] transition-all"
                    >
                      <Eye size={20} />
                    </Link>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow text-center">
                  <h3 className="text-xl font-black mb-3 text-[#1a1a1a] group-hover:text-[#d97706] transition-colors leading-tight uppercase tracking-tight">
                    {product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en)}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 flex-grow leading-relaxed font-medium">
                    {product.isFirestore ? (isAr ? product.description : product.descriptionEn) : (isAr ? product.description.ar : product.description.en)}
                  </p>

                  <div className={`flex items-center gap-3 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                    <a
                      href={`https://wa.me/201050001968?text=${isAr ? 'أريد الاستفسار عن' : 'I want to inquire about'}: ${product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] text-white p-4 rounded-2xl hover:bg-[#20bd5a] transition-all shadow-lg shadow-green-100 hover:scale-110 active:scale-95"
                    >
                      <MessageCircle size={22} />
                    </a>
                    <Link
                      to={`/product/${product.id}`}
                      className="flex-grow bg-[#1a1a1a] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#d97706] transition-all shadow-xl shadow-gray-100 active:scale-95"
                    >
                      {t('store_page.view_details')}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center items-center gap-3"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all ${
                  currentPage === page
                    ? 'bg-[#d97706] text-white shadow-lg shadow-orange-200'
                    : 'bg-white text-gray-500 border border-gray-100 hover:border-orange-200 hover:text-[#d97706]'
                }`}
              >
                {page}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

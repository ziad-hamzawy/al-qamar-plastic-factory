import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageCircle, Ruler, ShieldCheck, TreeDeciduous, ChevronLeft, ChevronRight, Loader2, Heart, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { localDb } from '../services/localDb';

import { useToast } from './Toast';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const isAr = i18n.language === 'ar';
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('qamar_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('qamar_favorites', JSON.stringify(favorites));
  }, [favorites]);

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

  useEffect(() => {
    const fetchProduct = () => {
      if (id) {
        const prod = localDb.getProductById(id);
        if (prod) {
          setProduct(prod);
        }
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
        <Loader2 className="animate-spin text-[#d97706]" size={48} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">{t('product_details.not_found')}</h2>
          <Link to="/" className="text-[#d97706] no-underline">{t('product_details.back_home')}</Link>
        </div>
      </div>
    );
  }

  const title = product.isFirestore ? (isAr ? product.title : product.titleEn) : (isAr ? product.title.ar : product.title.en);
  const description = product.isFirestore ? (isAr ? product.description : product.descriptionEn) : (isAr ? (product.fullDescription?.ar || product.description.ar) : (product.fullDescription?.en || product.description.en));

  // Gallery images from product or simulated if not present
  const galleryImages = product.galleryImages || [
    product.image,
    product.image.replace('q=80&w=800', 'q=80&w=801'),
    product.image.replace('q=80&w=800', 'q=80&w=802'),
    product.image.replace('q=80&w=800', 'q=80&w=803'),
  ];

  return (
    <div className="bg-[#fdfdfd] min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <nav className={`flex items-center gap-2 text-sm text-gray-500 mb-8 ${isAr ? 'flex-row' : 'flex-row-reverse justify-end'}`}>
          <Link to="/" className="hover:text-[#d97706] transition-colors">{t('store_page.breadcrumb_home')}</Link>
          {isAr ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          <Link to="/products" className="hover:text-[#d97706] transition-colors">{t('nav.store')}</Link>
          {isAr ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          <Link to={`/products/${product.category}`} className="hover:text-[#d97706] transition-colors">{t(`products.categories.${product.category}`)}</Link>
          {isAr ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          <span className="text-[#d97706] font-medium">{title}</span>
        </nav>

        {/* Product Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col ${isAr ? 'lg:flex-row' : 'lg:flex-row-reverse'} border border-gray-100 p-6 lg:p-10 gap-10`}
        >
          {/* Product Image Gallery */}
          <div className="lg:w-1/2 flex flex-col gap-6">
            <div className="h-[400px] lg:h-[500px] rounded-[32px] overflow-hidden relative shadow-inner bg-gray-50">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIndex}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  src={galleryImages[activeImageIndex]} 
                  alt={title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <button 
                onClick={() => toggleFavorite(product)}
                className={`absolute top-6 right-6 bg-white/90 backdrop-blur p-3 rounded-2xl shadow-xl transition-all transform hover:scale-110 active:scale-95 border border-gray-100 ${favorites.includes(product.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
              >
                <Heart size={24} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#d97706] scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={`${title} ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className={`lg:w-1/2 flex flex-col ${isAr ? 'text-right' : 'text-left'} justify-center`}>
            <div className="mb-4">
              <span className="bg-orange-50 text-[#d97706] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4">
                {t(`products.categories.${product.category}`)}
              </span>
              <h1 className="text-3xl lg:text-4xl font-black text-[#1a1a1a] mb-6 tracking-tight leading-tight uppercase font-sans">
                {title}
              </h1>
            </div>

            {/* Specifications */}
            <div className="mb-10">
              <h3 className="text-lg font-bold text-[#1a1a1a] mb-6 flex items-center gap-2 uppercase tracking-wider">
                <ShieldCheck size={20} className="text-[#d97706]" />
                {t('product_details.technical_specs')}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`bg-gray-50/80 backdrop-blur p-4 rounded-2xl flex items-center justify-between group hover:bg-white transition-all border border-transparent hover:border-gray-100 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                  <span className="text-gray-400 text-sm font-medium uppercase">{t('product_details.material_type')}</span>
                  <span className="font-bold text-[#1a1a1a]">
                    {product.isFirestore 
                      ? (isAr ? (product.specs?.materialType || '-') : (product.specsEn?.materialType || '-'))
                      : (isAr ? (product.specs?.materialType.ar || '-') : (product.specs?.materialType.en || '-'))}
                  </span>
                </div>
                <div className={`bg-gray-50/80 backdrop-blur p-4 rounded-2xl flex items-center justify-between group hover:bg-white transition-all border border-transparent hover:border-gray-100 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                  <span className="text-gray-400 text-sm font-medium uppercase">{t('product_details.size')}</span>
                  <span className="font-bold text-[#1a1a1a]">
                    {product.isFirestore 
                      ? (isAr ? (product.specs?.size || '-') : (product.specsEn?.size || '-'))
                      : (isAr ? (product.specs?.size.ar || '-') : (product.specs?.size.en || '-'))}
                  </span>
                </div>
                <div className={`bg-gray-50/80 backdrop-blur p-4 rounded-2xl flex items-center justify-between group hover:bg-white transition-all border border-transparent hover:border-gray-100 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                  <span className="text-gray-400 text-sm font-medium uppercase">{t('product_details.warranty')}</span>
                  <span className="font-bold text-[#1a1a1a]">
                    {product.isFirestore 
                      ? (isAr ? (product.specs?.warranty || '-') : (product.specsEn?.warranty || '-'))
                      : (isAr ? (product.specs?.warranty.ar || '-') : (product.specs?.warranty.en || '-'))}
                  </span>
                </div>
                <div className={`bg-gray-50/80 backdrop-blur p-4 rounded-2xl flex items-center justify-between group hover:bg-white transition-all border border-transparent hover:border-gray-100 ${isAr ? 'flex-row' : 'flex-row-reverse'}`}>
                  <span className="text-gray-400 text-sm font-medium uppercase">{t('product_details.color')}</span>
                  <span className="font-bold text-[#1a1a1a]">
                    {product.isFirestore 
                      ? (isAr ? (product.specs?.color || '-') : (product.specsEn?.color || '-'))
                      : (isAr ? (product.specs?.color.ar || '-') : (product.specs?.color.en || '-'))}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Description */}
            <div className="mb-10">
              <h3 className="text-lg font-bold text-[#1a1a1a] mb-4 uppercase tracking-wider">{t('product_details.description')}</h3>
              <p className="text-gray-500 leading-relaxed font-medium text-lg italic">
                "{description}"
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href={`tel:01050001968`}
                className="flex-1 bg-[#1a1a1a] text-white py-5 rounded-3xl font-black flex items-center justify-center gap-3 hover:bg-gray-800 transition-all transform active:scale-95 shadow-xl shadow-gray-200"
              >
                <Phone size={24} />
                <span>{t('product_details.consult_btn')}</span>
              </a>
              <a 
                href={`https://wa.me/201050001968?text=${i18n.language === 'ar' ? `أريد الاستفسار عن ${title}` : `I want to inquire about ${title}`}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] text-white py-5 rounded-3xl font-black flex items-center justify-center gap-3 hover:bg-[#128c7e] transition-all transform active:scale-95 shadow-xl shadow-green-100"
              >
                <MessageCircle size={24} />
                <span>{t('product_details.book_now_btn')}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

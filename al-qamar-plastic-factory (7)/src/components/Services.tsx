import { useState, useEffect } from 'react';
import { 
  Factory,
  Palette,
  ShieldCheck,
  Zap,
  Boxes,
  Globe,
  MessageCircle,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { localDb, subscribeToCollection } from '../services/localDb';

const staticServices = [
  {
    id: 's1',
    key: 'manufacturing',
    icon: Factory
  },
  {
    id: 's2',
    key: 'design',
    icon: Palette
  },
  {
    id: 's3',
    key: 'quality',
    icon: ShieldCheck
  },
  {
    id: 's4',
    key: 'durability',
    icon: Zap
  },
  {
    id: 's5',
    key: 'production',
    icon: Boxes
  },
  {
    id: 's6',
    key: 'export',
    icon: Globe
  }
 ];

interface FirestoreService {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  category: string;
  featured?: boolean;
  price?: string;
}

export default function Services({ isFullPage = false }: { isFullPage?: boolean }) {
  const { t, i18n } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [firestoreServices, setFirestoreServices] = useState<FirestoreService[]>([]);
  const servicesPerPage = 6;

  useEffect(() => {
    const fetchServices = () => {
      const services = localDb.getServices();
      // Sort: Featured first, then by name
      const sortedServices = [...services].sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.nameEn.localeCompare(b.nameEn);
      });
      setFirestoreServices(sortedServices);
    };

    fetchServices();

    const unsubscribe = subscribeToCollection('services', fetchServices);
    return () => unsubscribe();
  }, []);

  // Combine static and firestore services
  const allServices = [
    ...firestoreServices.map(s => ({ ...s, isStatic: false })),
    ...staticServices.map(s => ({ ...s, isStatic: true }))
  ];

  const totalPages = Math.ceil(allServices.length / servicesPerPage);
  const indexOfLastService = currentPage * servicesPerPage;
  const indexOfFirstService = indexOfLastService - servicesPerPage;
  
  const displayServices = allServices.slice(indexOfFirstService, indexOfLastService);

  // Create an array of slots to keep the grid height consistent
  const displaySlots = Array.from({ length: servicesPerPage }, (_, i) => displayServices[i] || null);

  return (
    <section className={`py-20 ${isFullPage ? 'bg-white' : 'bg-[#fdfdfd]'}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-[#1a1a1a] inline-block relative">
            {isFullPage ? t('services.title') : t('nav.services')}
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#d97706] rounded-full"></span>
          </h2>
          <p className="mt-8 text-gray-500 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displaySlots.map((service: any, index) => (
            service ? (
              <motion.div 
                key={service.id || index} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full"
              >
                <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-[#d97706] mb-6 group-hover:bg-[#d97706] group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-orange-200 group-hover:-rotate-3 overflow-hidden shrink-0 relative">
                  {service.isStatic ? (
                    <service.icon size={36} strokeWidth={1.5} />
                  ) : (
                    <img src={service.image} alt={service.nameEn} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  )}
                  {service.featured && (
                    <div className="absolute inset-0 bg-[#d97706]/10 pointer-events-none border-2 border-[#d97706] rounded-2xl" />
                  )}
                </div>
                {service.featured && (
                  <span className="text-[10px] font-bold text-[#d97706] uppercase tracking-[0.2em] mb-2">{t('products.featured_badge')}</span>
                )}
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3 group-hover:text-[#d97706] transition-colors line-clamp-1 px-2">
                  {service.isStatic ? t(`services.items.${service.key}.title`) : (i18n.language === 'ar' ? service.name : service.nameEn)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                  {service.isStatic ? t(`services.items.${service.key}.desc`) : (i18n.language === 'ar' ? service.description : service.descriptionEn)}
                </p>
                <div className="mt-auto w-10 h-1 bg-gray-100 rounded-full group-hover:w-20 group-hover:bg-[#d97706] transition-all duration-500"></div>
              </motion.div>
            ) : (
              <div key={`empty-${index}`} className="hidden lg:block opacity-0 pointer-events-none p-8 rounded-2xl border border-transparent"></div>
            )
          ))}
        </div>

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
                  if (isFullPage) window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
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
    </section>
  );
}

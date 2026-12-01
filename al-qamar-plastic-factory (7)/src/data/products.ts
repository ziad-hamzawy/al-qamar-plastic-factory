export interface Product {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  image: string;
  galleryImages?: string[];
  category: string;
  subCategory: string;
  featured?: boolean;
  fullDescription?: { ar: string; en: string };
  specs?: {
    materialType: { ar: string; en: string };
    size: { ar: string; en: string };
    warranty: { ar: string; en: string };
    color: { ar: string; en: string };
  };
}

export const products: Product[] = [
  // Home Mats
  {
    id: 'premium-mat-home-1',
    title: { ar: 'حصير منزلي فاخر - موديل الرمال', en: 'Premium Home Mat - Sand Model' },
    description: { ar: 'حصير منزلي عالي الجودة، متين ومقاوم للماء، مثالي للاستخدام المنزلي والديوانيات.', en: 'High-quality home mat, durable and waterproof, perfect for home use and guest rooms.' },
    image: 'https://images.unsplash.com/photo-1590483734724-383b85ad92e0?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1590483734724-383b85ad92e0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562664377-709f2c337eb2?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'residential',
    subCategory: 'mats',
    featured: true,
    specs: {
      materialType: { ar: 'بلاستيك بولي بروبلين', en: 'Polypropylene Plastic' },
      size: { ar: '2 × 3 متر', en: '2 x 3 meters' },
      warranty: { ar: 'سنتين', en: '2 Years' },
      color: { ar: 'بيج وذهبي', en: 'Beige and Gold' }
    }
  },
  {
    id: 'classic-home-mat',
    title: { ar: 'حصير منزلي كلاسيكي', en: 'Classic Home Mat' },
    description: { ar: 'تصميم كلاسيكي يجمع بين التراث والحداثة، سهل التنظيف ومثالي للاستخدام اليومي.', en: 'Classic design combining heritage and modernity, easy to clean and perfect for daily use.' },
    image: 'https://images.unsplash.com/photo-1628177142818-93e26995c26d?q=80&w=800&auto=format&fit=crop',
    category: 'residential',
    subCategory: 'mats',
    specs: {
      materialType: { ar: 'بولي بروبلين عالي الكثافة', en: 'High Density PP' },
      size: { ar: '3 × 4 متر', en: '3 x 4 meters' },
      warranty: { ar: 'سنة واحدة', en: '1 Year' },
      color: { ar: 'أحمر ونقوش عربية', en: 'Red with Arabic patterns' }
    }
  },
  {
    id: 'modern-living-mat',
    title: { ar: 'حصير مودرن لغرف المعيشة', en: 'Modern Living Room Mat' },
    description: { ar: 'حصير بلاستيك بتصميم عصري يناسب الديكورات الحديثة، مريح وعملي.', en: 'Plastic mat with modern design suitable for modern decors, comfortable and practical.' },
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop',
    category: 'residential',
    subCategory: 'mats',
    specs: {
      materialType: { ar: 'بلاستيك مقوى', en: 'Reinforced Plastic' },
      size: { ar: '2.5 × 3.5 متر', en: '2.5 x 3.5 meters' },
      warranty: { ar: 'سنتين', en: '2 Years' },
      color: { ar: 'رمادي وأبيض', en: 'Gray and White' }
    }
  },

  // Trip/Picnic Mats
  {
    id: 'agri-mat-multi',
    title: { ar: 'حصير رحلات عائلي مقاوم للماء', en: 'Waterproof Family Picnic Mat' },
    description: { ar: 'حصير رحلات عملي ومثالي للنزهات، والحدائق، والبر، خفيف الوزن وسهل التخزين.', en: 'Practical picnic mat ideal for outings, parks, and trips, lightweight and easy to store.' },
    image: 'https://images.unsplash.com/photo-1523315340058-29369d76378e?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1523315340058-29369d76378e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533512930330-4ac257c86793?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'trips',
    subCategory: 'trips',
    featured: true,
    specs: {
      materialType: { ar: 'بوليمر مقاوم للماء والاتساخ', en: 'Waterproof Polymer' },
      size: { ar: '2.5 × 3 متر', en: '2.5 x 3 meters' },
      warranty: { ar: 'سنتين', en: '2 Years' },
      color: { ar: 'مخطط عريض زاهي', en: 'Bright Wide Striped' }
    }
  },
  {
    id: 'desert-safari-mat',
    title: { ar: 'حصير سفاري للبر', en: 'Desert Safari Mat' },
    description: { ar: 'مصمم خصيصاً ليتحمل رمال الصحراء والظروف القاسية، سهل التنظيف بالماء.', en: 'Specially designed to withstand desert sand and harsh conditions, easy to clean with water.' },
    image: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77?q=80&w=800&auto=format&fit=crop',
    category: 'trips',
    subCategory: 'trips',
    specs: {
      materialType: { ar: 'بلاستيك معالج كيميائياً', en: 'Treated Plastic' },
      size: { ar: '2 × 2 متر', en: '2 x 2 meters' },
      warranty: { ar: '6 أشهر', en: '6 Months' },
      color: { ar: 'ترابي', en: 'Earthy' }
    }
  },
  {
    id: 'beach-picnic-mat',
    title: { ar: 'حصير نزهات الشاطئ', en: 'Beach Picnic Mat' },
    description: { ar: 'مقاوم للرطوبة والرمال، ألوان زاهية ومبهجة للرحلات العائلية.', en: 'Moisture and sand resistant, bright and cheerful colors for family trips.' },
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop',
    category: 'trips',
    subCategory: 'trips',
    specs: {
      materialType: { ar: 'بولي إيثيلين ثقيل', en: 'Heavy Polyethylene' },
      size: { ar: '1.8 × 2.5 متر', en: '1.8 x 2.5 meters' },
      warranty: { ar: 'سنة واحدة', en: '1 Year' },
      color: { ar: 'أزرق ومخطط', en: 'Blue and Striped' }
    }
  },

  // Mosque Mats
  {
    id: 'mosque-mat-premium',
    title: { ar: 'حصير مساجد فاخر', en: 'Premium Mosque Mat' },
    description: { ar: 'حصير صلاة عالي الجودة، مريح للركبتين ونقوش إسلامية مميزة.', en: 'High-quality prayer mat, comfortable for knees with distinctive Islamic patterns.' },
    image: 'https://images.unsplash.com/photo-1564769662533-4f00a87b4056?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1564769662533-4f00a87b4056?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1597935216744-805ab59ef6bd?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'mosque',
    subCategory: 'mosque',
    featured: true,
    specs: {
      materialType: { ar: 'بلاستيك طبي ناعم', en: 'Soft Medical Plastic' },
      size: { ar: '1.2 × 12 متر (رول)', en: '1.2 x 12 meters (Roll)' },
      warranty: { ar: '3 سنوات', en: '3 Years' },
      color: { ar: 'أخضر ملكي', en: 'Royal Green' }
    }
  },
  {
    id: 'mosque-mat-standard',
    title: { ar: 'حصير مساجد اقتصادي', en: 'Economic Mosque Mat' },
    description: { ar: 'حل عملي وفعال للمساجد والمصليات الخارجية، سهل التركيب والصف.', en: 'Practical and effective solution for mosques and outdoor prayer areas, easy to install.' },
    image: 'https://images.unsplash.com/photo-1519817914152-22d216bb9170?q=80&w=800&auto=format&fit=crop',
    category: 'mosque',
    subCategory: 'mosque',
    specs: {
      materialType: { ar: 'بولي بروبلين', en: 'Polypropylene' },
      size: { ar: '1.2 × 10 متر (رول)', en: '1.2 x 10 meters (Roll)' },
      warranty: { ar: 'سنة واحدة', en: '1 Year' },
      color: { ar: 'أحمر تقليدي', en: 'Traditional Red' }
    }
  },
  {
    id: 'prayer-hall-mat',
    title: { ar: 'حصير مصليات عامة', en: 'Public Prayer Hall Mat' },
    description: { ar: 'متين جداً ويتحمل الاستخدام المكثف في الأماكن العامة والمصليات.', en: 'Very durable and withstands heavy use in public places and prayer halls.' },
    image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop',
    category: 'mosque',
    subCategory: 'mosque',
    specs: {
      materialType: { ar: 'بلاستيك ثقيل', en: 'Heavy Plastic' },
      size: { ar: 'حسب الطلب', en: 'Customizable' },
      warranty: { ar: '2 سنة', en: '2 Years' },
      color: { ar: 'بني داكن', en: 'Dark Brown' }
    }
  }
];

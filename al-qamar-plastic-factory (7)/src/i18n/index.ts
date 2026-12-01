import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        store: 'Products',
        services: 'Services',
        about: 'About Us',
        contact: 'Contact Us',
      },
      hero: {
        title: 'ALQamar Factory for Plastic Mats and Export',
        subtitle: 'ALQamar Factory | Plastic Industrial Mats | Global Quality',
        description: 'Premium plastic products for agricultural, residential, and industrial applications. With ISO 9001 standards and strong industrial expertise, we offer high-durability mat products built for performance and export.',
        cta_whatsapp: 'Request a Quote Now',
        cta_call: 'Call Directly',
      },
      products: {
        title: 'Our Products',
        subtitle: 'Browse our full collection of high-quality plastic mats',
        view_all: 'View All Products',
        details: 'View Details',
        featured_badge: 'Featured',
        categories: {
          residential: 'Home Mats',
          trips: 'Trip Mats',
          mosque: 'Mosque Mats',
        },
        subcategories: {
          bedrooms: 'Bedrooms',
          'living-rooms': 'Living Rooms',
          'dining-rooms': 'Dining Rooms',
          'other-home': 'Other Home Furnishings',
          desks: 'Desks',
          chairs: 'Chairs',
          storage: 'Storage',
          'garden-items': 'Garden Items',
        }
      },
      services: {
        title: 'Our Specialist Services',
        subtitle: 'Advanced industrial solutions for flooring and global distribution',
        items: {
          manufacturing: { title: 'Advanced Manufacturing', desc: 'State-of-the-art production lines for high-density mats.' },
          design: { title: 'Creative Designs', desc: 'Modern and heritage patterns that suit every aesthetic.' },
          quality: { title: 'Quality Assurance', desc: 'ISO 9001 certified production for guaranteed consistency.' },
          durability: { title: 'Industrial Durability', desc: 'Moisture and wear-resistant products built to last.' },
          production: { title: 'High Capacity', desc: 'Fast delivery for large distribution and wholesale orders.' },
          export: { title: 'Global Export', desc: 'Trusted international shipping to over 10 countries.' },
        },
        contact_now: 'Contact Now',
        whatsapp_now: 'WhatsApp Now',
      },
      why_trust_us: {
        title: 'Why Choose Us?',
        features: {
          experience: {
            title: 'Industrial Expertise',
            desc: 'Our specialized team brings years of manufacturing excellence and industrial knowledge.'
          },
          quality: {
            title: 'ISO 9001 Standards',
            desc: 'We follow international quality standards and use premium materials for all products.'
          },
          speed: {
            title: 'Global Export',
            desc: 'We guarantee fast delivery across the Kingdom and professional international shipping.'
          },
          support: {
            title: 'Excellent Support',
            desc: 'We are here to answer all your inquiries and follow up on your requests.'
          },
        }
      },
      testimonials: {
        title: 'Customer Reviews',
        items: {
          professionalism: {
            text: 'ALQamar Factory is characterized by high professionalism and extreme precision in production. Technical standards were fully adhered to, reflecting extensive experience in manufacturing.',
            author: 'Verified Customer'
          },
          restaurant: {
            text: 'We dealt with them for our cafe mats. Professionalism in deadlines and the quality was very wonderful.',
            author: 'Verified Customer'
          },
          office: {
            text: 'The best place for high-density industrial mats. The designs are modern and very durable.',
            author: 'Verified Customer'
          }
        }
      },
      map: {
        title: 'Our Location on Map',
        view_on_google: 'View on Google Maps',
      },
      footer: {
        about_title: 'ALQamar Factory',
        about_desc: 'Your premium destination for high-quality plastic mats. Combining ISO 9001 standards with industrial excellence for local and international markets.',
        quick_links: 'Quick Links',
        our_services: 'Our Products',
        contact_us: 'Contact Us',
        phone: '01050001968',
        address: '12 Al Suwaidi St, Shubra Al-Khaimah, First, Qalyubia, Egypt',
        email: 'info@alqamar-factory.com',
        rights: '© 2026 ALQamar Factory. All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms and Conditions',
      },
      faq: {
        title: 'Common Questions',
        subtitle: 'Everything you need to know about ALQamar Factory',
        q1: 'Is ALQamar Factory ISO 9001:2015 certified?',
        a1: 'Yes, ALQamar Factory is officially ISO 9001:2015 certified by Brilliant Certification, confirming its commitment to an internationally recognized quality management system.',
        q2: 'What is the scope of the ISO quality certification?',
        a2: 'The certification covers the manufacturing of plastic, plastic carpets, and exporting, meaning all production and export processes are subject to a certified quality system.',
        q3: 'Is the factory a member of any official industrial body in Egypt?',
        a3: 'Yes, the factory is a registered member of the Chamber of Chemical Industries – Federation of Egyptian Industries, and the registered activity is plastic carpets.',
        q4: 'Are the certificates and licenses currently valid?',
        a4: 'Yes, the certificates and licenses are currently valid. Both the ISO certificate and the Chamber membership are active and up to date.',
        q5: 'What distinguishes ALQamar products from others?',
        a5: 'Our products are characterized by high durability, resistance to wear, moisture, and color fading. We maintain consistent quality according to ISO standards, offer a variety of classic and heritage Egyptian designs, ensure ease of cleaning and use, and have the capacity to meet large export orders on schedule.',
      },
      whatsapp: {
        chat: 'Chat with us on WhatsApp',
      },
      about: {
        title: 'About Us | ALQamar Factory - Global Quality Plastic Solutions',
        subtitle: 'Industrial Excellence | ISO 9001 Standards | Professional Export Services',
        welcome: 'Welcome to ALQamar Factory',
        intro: 'Your premier destination for high-quality plastic products and industrial manufacturing solutions. We provide ISO 9001 certified products with long experience in manufacturing and export. As a leading factory in the region, we specialize in durable plastic solutions for agricultural, residential, and industrial projects.',
        story_title: 'Our Journey - Excellence in Plastic Manufacturing',
        story_desc: 'Our story began with a commitment to providing high-quality domestic and international plastic solutions. We are specialized in the production of high-grade plastic products using advanced technology and premium materials. As a leading manufacturer, we have served clients across the region and the international market with products that combine durability and efficiency.',
        why_us: 'Why Choose ALQamar Factory?',
        reasons: [
          'Unmatched durability using premium polypropylene.',
          'Global export capabilities and supply chain excellence.',
          'ISO 9001 certified quality and manufacturing standards.'
        ],
        specializations: {
          title: 'Our Capabilities - Plastic Manufacturing & Export',
          items: {
            bedrooms: { title: 'Domestic Plastic Mats', desc: 'Various designs and sizes suitable for home interiors.' },
            wardrobes: { title: 'High Density Flooring', desc: 'Heavy-duty solutions for warehouses and commercial spaces.' },
            kitchens: { title: 'Global Export Quality', desc: 'Products manufactured to meet international standards.' },
            doors: { title: 'Custom Manufacturing', desc: 'Production of mats with custom colors and patterns upon request.' },
            ikea: { title: 'ISO Certification', desc: 'Strict adherence to international quality management systems.' },
            parquet: { title: 'Logistics Network', desc: 'Reliable delivery services locally and worldwide shipping.' }
          },
          additional: {
            title: 'Additional Services:',
            desc: 'OEM manufacturing, bulk supply for major projects, and industrial consulting for flooring requirements.'
          }
        },
        locations: {
          title: 'Exporting to various countries',
          items: ['Libya', 'Sudan', 'Algeria', 'Mauritania', 'Chad', 'Somalia', 'UAE', 'Kenya', 'Senegal', 'Guinea'],
          desc: 'We are proud to serve our customers globally, delivering high-quality products to various international markets.'
        },
        export_countries: {
          title: 'Serving International Markets',
          subtitle: 'We export our premium quality products to several countries across the region and beyond.',
          items: [
            { name: 'Libya', code: 'LY' },
            { name: 'Sudan', code: 'SD' },
            { name: 'Algeria', code: 'DZ' },
            { name: 'Mauritania', code: 'MR' },
            { name: 'Chad', code: 'TD' },
            { name: 'Somalia', code: 'SO' },
            { name: 'UAE', code: 'AE' },
            { name: 'Kenya', code: 'KE' },
            { name: 'Senegal', code: 'SN' },
            { name: 'Guinea', code: 'GN' }
          ]
        },
        cta_title: 'Contact ALQamar Factory Now',
        cta_subtitle: '24/7 Service - Always available to meet your requests at any time',
        cta_now: 'Call Directly',
        whatsapp_now: 'WhatsApp Contact'
      },
      store_page: {
        breadcrumb_home: 'Home',
        breadcrumb_store: 'Products',
        title: 'ALQamar Factory Products',
        subtitle: 'Browse our full collection of plastic mats and floor solutions designed with the highest standards of quality and durability to suit your needs.',
        new_badge: 'New',
        view_details: 'View Details'
      },
      product_details: {
        not_found: 'Product not found',
        back_home: 'Back to Home',
        breadcrumb_store: 'Products',
        breadcrumb_category: 'Category',
        technical_specs: 'Technical Specifications',
        material_type: 'Material',
        size: 'Size',
        warranty: 'Warranty',
        color: 'Color',
        high_quality: 'High Quality',
        precise_sizes: 'Precise Sizes',
        guaranteed_quality: 'Guaranteed Quality',
        description: 'Product Description',
        consult_btn: 'Contact Sales Department',
        book_now_btn: 'Inquiry via WhatsApp',
        customizable_note: '* All our products are customizable upon request'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        store: 'المنتجات',
        services: 'الخدمات',
        about: 'من نحن',
        contact: 'اتصل بنا',
      },
      hero: {
        title: 'مصنع القمر للحصير البلاستيك والتصدير',
        subtitle: 'مصنع القمر | حصير صناعي بلاستيكي | جودة عالمية',
        description: 'منتجات بلاستيكية متميزة للتطبيقات الزراعية والسكنية والصناعية. بمعايير ISO 9001 وخبرة صناعية قوية، بنقدّم لك حصيراً عالي المتانة مصمماً للأداء والتصدير.',
        cta_whatsapp: 'اطلب عرض سعر الآن',
        cta_call: 'إتصل مباشرة',
      },
      products: {
        title: 'منتجاتنا',
        subtitle: 'تصفح مجموعتنا الكاملة من الحصير البلاستيك عالي الجودة',
        view_all: 'عرض جميع المنتجات',
        details: 'عرض التفاصيل',
        featured_badge: 'مميز',
        categories: {
          residential: 'حصيرة منازل',
          trips: 'حصيرة رحلات',
          mosque: 'حصيرة مساجد',
        },
        subcategories: {
          bedrooms: 'غرف نوم',
          'living-rooms': 'غرف معيشة',
          'dining-rooms': 'غرف طعام',
          'other-home': 'أثاث منزلي آخر',
          desks: 'مكاتب',
          chairs: 'كراسي',
          storage: 'وحدات تخزين',
          'garden-items': 'مستلزمات حدائق',
        }
      },
      services: {
        title: 'خدماتنا المتخصصة',
        subtitle: 'حلول صناعية متطورة للحصير والتوزيع العالمي',
        items: {
          manufacturing: { title: 'تصنيع متطور', desc: 'خطوط إنتاج حديثة لإنتاج حصير عالي الكثافة.' },
          design: { title: 'تصميمات مبتكرة', desc: 'نقوش عصرية وتراثية تناسب كافة الأذواق.' },
          quality: { title: 'ضمان الجودة', desc: 'إنتاج حاصل على ISO 9001 لضمان جودة ثابتة.' },
          durability: { title: 'متانة صناعية', desc: 'منتجات مقاومة للرطوبة والتآكل مصممة لتدوم.' },
          production: { title: 'قدرة ضخمة', desc: 'سرعة في تنفيذ طلبيات التوزيع والتوريدات الكبيرة.' },
          export: { title: 'تصدير عالمي', desc: 'شحن دولي موثوق لأكثر من 10 دول حول العالم.' },
        },
        contact_now: 'اتصل الآن',
        whatsapp_now: 'واتساب الآن',
      },
      why_trust_us: {
        title: 'لماذا يثق بنا العملاء',
        features: {
          experience: {
            title: 'خبرة صناعية',
            desc: 'يتمتع فريقنا المتخصص بسنوات من التميز في التصنيع والمعرفة الصناعية.'
          },
          quality: {
            title: 'معايير ISO 9001',
            desc: 'نتبع معايير الجودة الدولية ونستخدم خامات ممتازة في جميع منتجاتنا.'
          },
          speed: {
            title: 'تصدير عالمي',
            desc: 'نضمن التوصيل السريع لجميع أنحاء المملكة والشحن الدولي الاحترافي.'
          },
          support: {
            title: 'دعم عملاء ممتاز',
            desc: 'نحن هنا للإجابة على جميع استفساراتكم ومتابعة طلباتكم.'
          },
        }
      },
      testimonials: {
        title: 'آراء عملائنا',
        items: {
          professionalism: {
            text: 'تتميز مصنع القمر بالاحترافية العالية والدقة المتناهية في الإنتاج. تم الالتزام التام بالمعايير الفنية، مما يعكس خبرة واسعة في التصنيع.',
            author: 'عميل موثق'
          },
          restaurant: {
            text: 'تعاملنا معهم لتجهيز حصير الكافيه الخاص بنا. الاحترافية في المواعيد والجودة كانت رائعة جداً.',
            author: 'عميل موثق'
          },
          office: {
            text: 'أفضل مكان للحصول على حصير صناعي عالي الكثافة. التصميمات عصرية ومتينة للغاية.',
            author: 'عميل موثق'
          }
        }
      },
      map: {
        title: 'موقعنا على الخريطة',
        view_on_google: 'عرض على خرائط جوجل',
      },
      footer: {
        about_title: 'مصنع القمر',
        about_desc: 'مصنع القمر للحصير البلاستيك هو وجهتكم لمنتجات عالية الجودة بمعايير ISO 9001، نجمع بين المتانة والتصميمات العصرية للسوق المحلي والتصدير.',
        quick_links: 'روابط سريعة',
        our_services: 'منتجاتنا',
        contact_us: 'اتصل بنا',
        phone: '01050001968',
        address: '١٢ شارع السويدي، شبرا الخيمة أول، القليوبية، مصر',
        email: 'info@alqamar-factory.com',
        rights: '© 2026 مصنع القمر. جميع الحقوق محفوظة.',
        privacy: 'سياسة الخصوصية',
        terms: 'الشروط والأحكام',
      },
      faq: {
        title: 'الأسئلة الشائعة',
        subtitle: 'كل ما تحتاج لمعرفته عن مصنع القمر',
        q1: 'هل مصنع القمر حاصل على شهادة ISO 9001:2015؟',
        a1: 'نعم، مصنع القمر حاصل رسميًا على شهادة ISO 9001:2015 من جهة Brilliant Certification، مما يؤكد التزامه بنظام إدارة جودة معتمد دوليًا.',
        q2: 'ما نطاق شهادة الجودة ISO؟',
        a2: 'تشمل الشهادة تصنيع البلاستيك والسجاد البلاستيكي والتصدير، مما يعني أن جميع عمليات الإنتاج والتصدير تخضع لنظام جودة معتمد.',
        q3: 'هل المصنع عضو في جهة صناعية رسمية في مصر؟',
        a3: 'نعم، المصنع عضو مسجل في غرفة الصناعات الكيماوية – اتحاد الصناعات المصرية، والنشاط المسجل هو السجاد البلاستيكي.',
        q4: 'هل الشهادات والتراخيص سارية المفعول؟',
        a4: 'نعم، الشهادات والتراخيص سارية المفعول. كل من شهادة ISO وعضوية الغرفة سارية وحالية.',
        q5: 'ما الذي يميز منتجات القمر عن غيرها؟',
        a5: 'تتميز المنتجات بالمتانة العالية، ومقاومة التآكل والرطوبة وبهتان الألوان، وجودة ثابتة وفق معايير ISO، وتنوع في التصميمات الكلاسيكية والتراثية المصرية، وسهولة التنظيف والاستخدام، والقدرة على تلبية طلبات التصدير الكبيرة في المواعيد المحددة.',
      },
      whatsapp: {
        chat: 'تواصل معنا عبر واتساب',
      },
      about: {
        title: 'من نحن | مصنع القمر - حلول بلاستيكية بجودة عالمية',
        subtitle: 'تميز صناعي | معايير ISO 9001 | خدمات تصدير احترافية',
        welcome: 'مرحباً بكم في مصنع القمر',
        intro: 'وجهتكم الأولى لأفضل منتجات البلاستيك والحلول الصناعية. نحن نوفر لكم جودة ثابتة وموثوقة بخبرة طويلة في التصنيع والتصدير. باعتبارنا مصنعاً رائداً، نتخصص في حلول البلاستيك المتينة للتطبيقات الزراعية والسكنية والمشاريع الصناعية.',
        story_title: 'رحلتنا - التميز في صناعة البلاستيك',
        story_desc: 'بدأت قصتنا بالالتزام بتقديم حلول بلاستيكية محلية ودولية عالية الجودة. نحن متخصصون في إنتاج المنتجات البلاستيكية عالية الجودة باستخدام تكنولوجيا متقدمة وخامات ممتازة. باعتبارنا مصنعاً رائداً، خدمنا العملاء في كافة أنحاء المنطقة والسوق الدولي بمنتجات تجمع بين المتانة والكفاءة.',
        why_us: 'لماذا تختار مصنع القمر؟',
        reasons: [
          'متانة لا تضاهى باستخدام البولي بروبلين الممتاز.',
          'قدرات تصديرية عالمية وتميز في سلسلة التوريد.',
          'معايير جودة وتصنيع حاصلة على شهادة ISO 9001.'
        ],
        specializations: {
          title: 'قدراتنا - تصنيع البلاستيك والتصدير',
          items: {
            bedrooms: { title: 'حصير بلاستيك منزلي', desc: 'تصميمات ومقاسات متنوعة تناسب كافة المساحات المنزلية.' },
            wardrobes: { title: 'أرضيات عالية الكثافة', desc: 'حلول شديدة التحمل للمستودعات والمساحات التجارية.' },
            kitchens: { title: 'جودة تصدير عالمية', desc: 'منتجات مصنعة وفق أرقى المعايير الدولية.' },
            doors: { title: 'تصنيع حسب الطلب', desc: 'إنتاج حصير بألوان وأنماط مخصصة حسب رغبة العميل.' },
            ikea: { title: 'شهادة الأيزو ISO', desc: 'الالتزام التام بأنظمة إدارة الجودة لضمان أفضل إنتاج.' },
            parquet: { title: 'شبكة لوجستية متطورة', desc: 'خدمات توصيل سريعة موثوقة محلياً ودولياً.' }
          },
          additional: {
            title: 'خدمات إضافية:',
            desc: 'التصنيع للغير (OEM)، التوريد بالجملة للمشاريع الكبرى، والاستشارات الصناعية لمتطلبات الأرضيات.'
          }
        },
        locations: {
          title: 'تصدير إلى دول متعددة',
          items: ['ليبيا', 'السودان', 'الجزائر', 'موريتانيا', 'تشاد', 'الصومال', 'الإمارات', 'كينيا', 'السنغال', 'غينيا'],
          desc: 'نفخر بخدمة عملائنا عالمياً، ونقدم منتجات عالية الجودة لمختلف الأسواق الدولية.'
        },
        export_countries: {
          title: 'نخدم الأسواق الدولية',
          subtitle: 'نحن نصدر منتجاتنا ذات الجودة الممتازة إلى العديد من الدول في المنطقة وخارجها.',
          items: [
            { name: 'ليبيا', code: 'LY' },
            { name: 'السودان', code: 'SD' },
            { name: 'الجزائر', code: 'DZ' },
            { name: 'موريتانيا', code: 'MR' },
            { name: 'تشاد', code: 'TD' },
            { name: 'الصومال', code: 'SO' },
            { name: 'الإمارات', code: 'AE' },
            { name: 'كينيا', code: 'KE' },
            { name: 'السنغال', code: 'SN' },
            { name: 'غينيا', code: 'GN' }
          ]
        },
        cta_title: 'تواصل مع مصنع القمر الآن',
        cta_subtitle: 'خدمة 24/7 - متاحون دائماً لتلبية طلباتكم في أي وقت',
        call_now: 'اتصل مباشرة',
        whatsapp_now: 'تواصل واتساب'
      },
      store_page: {
        breadcrumb_home: 'الرئيسية',
        breadcrumb_store: 'المنتجات',
        title: 'منتجات مصنع القمر',
        subtitle: 'تصفح مجموعتنا الكاملة من الحصير البلاستيك وحلول الأرضيات المصممة بأعلى معايير الجودة والإتقان لتناسب احتياجاتكم.',
        new_badge: 'جديد',
        view_details: 'عرض التفاصيل'
      },
      product_details: {
        not_found: 'المنتج غير موجود',
        back_home: 'العودة للرئيسية',
        breadcrumb_store: 'المنتجات',
        breadcrumb_category: 'التصنيف',
        technical_specs: 'المواصفات الفنية',
        material_type: 'الخامة',
        size: 'المقاس',
        warranty: 'الضمان',
        color: 'اللون',
        high_quality: 'جودة عالية',
        precise_sizes: 'مقاسات دقيقة',
        guaranteed_quality: 'جودة مضمونة',
        description: 'وصف المنتج',
        consult_btn: 'تواصل مع قسم المبيعات',
        book_now_btn: 'استفسار عبر واتساب',
        customizable_note: '* جميع منتجاتنا قابلة للتعديل حسب الطلب'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'cookie', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'],
    }
  });

export default i18n;

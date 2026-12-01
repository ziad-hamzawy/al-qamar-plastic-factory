import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="bg-[#fdfdfd] min-h-screen pt-10 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`mb-12 ${isAr ? 'md:text-right text-right' : 'md:text-left text-left'}`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-6 tracking-tight">
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            {isAr 
              ? 'آخر تحديث: مارس 2026' 
              : 'Last Updated: March 2026'}
          </p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '1. جمع المعلومات' : '1. Information Collection'}
              </h2>
              <p>
                {isAr 
                  ? 'نقوم بجمع المعلومات التي تقدمها لنا مباشرة عند استخدامك لموقعنا أو خدماتنا، مثل الاسم، رقم الهاتف، وعنوان البريد الإلكتروني عند التواصل معنا أو طلب خدماتنا.'
                  : 'We collect information you provide directly to us when using our website or services, such as your name, phone number, and email address when contacting us or requesting our services.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '2. استخدام المعلومات' : '2. Use of Information'}
              </h2>
              <p>
                {isAr 
                  ? 'نستخدم المعلومات التي نجمعها لتقديم خدماتنا وتحسينها، والتواصل معك بشأن طلباتك واستفساراتك، وتقديم دعم العملاء.'
                  : 'We use the information we collect to provide and improve our services, communicate with you regarding your requests and inquiries, and provide customer support.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '3. حماية المعلومات' : '3. Information Protection'}
              </h2>
              <p>
                {isAr 
                  ? 'نحن نتخذ إجراءات أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف.'
                  : 'We take appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '4. مشاركة المعلومات' : '4. Information Sharing'}
              </h2>
              <p>
                {isAr 
                  ? 'نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط مع مزودي الخدمات الموثوقين الذين يساعدوننا في تشغيل موقعنا وتقديم خدماتنا.'
                  : 'We do not sell or rent your personal information to third parties. We may only share your information with trusted service providers who assist us in operating our website and providing our services.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '5. التغييرات على سياسة الخصوصية' : '5. Changes to Privacy Policy'}
              </h2>
              <p>
                {isAr 
                  ? 'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإعلامك بأي تغييرات جوهرية عن طريق نشر السياسة المحدثة على هذه الصفحة.'
                  : 'We may update this privacy policy from time to time. We will notify you of any material changes by posting the updated policy on this page.'}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                {isAr ? '6. اتصل بنا' : '6. Contact Us'}
              </h2>
              <p>
                {isAr 
                  ? 'إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا عبر البريد الإلكتروني أو رقم الهاتف الموضح في أسفل الصفحة.'
                  : 'If you have any questions about this privacy policy, please contact us via email or the phone number provided at the bottom of the page.'}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

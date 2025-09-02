import React, { useState, useEffect } from "react";
import web from "../assets/web.mp4";
import w1 from "../assets/w1.avif";
import w2 from "../assets/w2.jpeg";
import w3 from "../assets/w3.webp";
import { useLanguage } from '../context/LanguageContext';

const webTranslations = {
  heroTitle: {
    en: 'Building the <span class="text-[#00bfff]">Web of Tomorrow</span>',
    ar: 'نبني <span class="text-[#00bfff]">ويب المستقبل</span>',
    he: 'בונים את <span class="text-[#00bfff]">האינטרנט של המחר</span>'
  },
  heroDesc: {
    en: 'We create responsive, scalable, and high-performing web solutions that empower businesses to grow, engage, and succeed in the digital world.',
    ar: 'نصمم حلول ويب متجاوبة وقابلة للتوسع وعالية الأداء لتمكين الشركات من النمو والتفاعل والنجاح في العالم الرقمي.',
    he: 'אנו יוצרים פתרונות אינטרנט רספונסיביים, ניתנים להרחבה וביצועים גבוהים שמעצימים עסקים לצמוח, להתחבר ולהצליח בעולם הדיגיטלי.'
  },
  serviceTitle: {
    en: 'What Our Web Development Service Includes',
    ar: 'ما الذي تتضمنه خدمات تطوير الويب لدينا',
    he: 'מה כוללות שירותי פיתוח האתרים שלנו'
  },
  serviceList: {
    en: [
      'Custom Website Design & Development',
      'E-commerce Solutions',
      'Web Applications & Portals',
      'API & Third-Party Integrations',
      'CMS Development (WordPress, Headless CMS)',
    ],
    ar: [
      'تصميم وتطوير مواقع مخصصة',
      'حلول التجارة الإلكترونية',
      'تطبيقات الويب والبورتالات',
      'تكامل واجهات برمجة التطبيقات والطرف الثالث',
      'تطوير أنظمة إدارة المحتوى (ووردبريس، Headless CMS)',
    ],
    he: [
      'עיצוב ופיתוח אתרים מותאמים אישית',
      'פתרונות מסחר אלקטרוני',
      'אפליקציות אינטרנט ופורטלים',
      'אינטגרציות API וצד שלישי',
      'פיתוח מערכות ניהול תוכן (וורדפרס, Headless CMS)',
    ]
  },
  whoTitle: {
    en: "Who It's For?",
    ar: 'لمن هذه الخدمات؟',
    he: 'למי זה מיועד?'
  },
  whoDesc: {
    en: 'Our <span class="font-semibold text-[#00bfff]">Web Development solutions</span> go beyond just creating websites — we build powerful, scalable, and user-focused platforms that help startups, enterprises, and organizations of all sizes thrive in the digital era. From crafting visually stunning front-ends to developing secure and high-performing back-end systems, we ensure your brand stands out while delivering seamless functionality. With our expertise, you can establish a strong online presence, streamline operations, enhance customer experiences, and drive long-term business growth.',
    ar: 'حلول <span class="font-semibold text-[#00bfff]">تطوير الويب</span> لدينا تتجاوز مجرد إنشاء المواقع — نحن نبني منصات قوية وقابلة للتوسع ومركزة على المستخدم تساعد الشركات الناشئة والمؤسسات والمنظمات من جميع الأحجام على النجاح في العصر الرقمي. من تصميم واجهات أمامية مذهلة إلى تطوير أنظمة خلفية آمنة وعالية الأداء، نضمن تميز علامتك التجارية مع تقديم وظائف سلسة. بخبرتنا، يمكنك تأسيس حضور قوي على الإنترنت، وتبسيط العمليات، وتعزيز تجارب العملاء، ودفع النمو طويل الأمد للأعمال.',
    he: 'הפתרונות שלנו ל-<span class="font-semibold text-[#00bfff]">פיתוח אתרים</span> הם מעבר ליצירת אתרים — אנו בונים פלטפורמות חזקות, ניתנות להרחבה וממוקדות משתמש שמסייעות לסטארטאפים, ארגונים ועסקים מכל הגדלים להצליח בעידן הדיגיטלי. מעיצוב פרונטאנד מרהיב ועד פיתוח מערכות באקאנד מאובטחות וביצועיות, אנו מבטיחים שהמותג שלך יבלוט תוך מתן פונקציונליות חלקה. עם המומחיות שלנו, תוכל לבסס נוכחות חזקה ברשת, לייעל תהליכים, לשפר חוויות לקוח ולהניע צמיחה עסקית ארוכת טווח.'
  },
  whoCards: {
    en: [
      { title: 'Startups', desc: 'Launch fast, scale quickly with robust websites.' },
      { title: 'Small Businesses', desc: 'Boost visibility and attract more customers online.' },
      { title: 'Enterprises', desc: 'Custom solutions for scaling and digital transformation.' },
      { title: 'E-commerce', desc: 'Seamless shopping experiences for global audiences.' },
    ],
    ar: [
      { title: 'الشركات الناشئة', desc: 'انطلق بسرعة وتوسع بسرعة مع مواقع قوية.' },
      { title: 'الأعمال الصغيرة', desc: 'عزز الظهور واجذب المزيد من العملاء عبر الإنترنت.' },
      { title: 'المؤسسات', desc: 'حلول مخصصة للتوسع والتحول الرقمي.' },
      { title: 'التجارة الإلكترونية', desc: 'تجارب تسوق سلسة لجمهور عالمي.' },
    ],
    he: [
      { title: 'סטארטאפים', desc: 'השקה מהירה והתרחבות עם אתרים חזקים.' },
      { title: 'עסקים קטנים', desc: 'הגבר נראות ומשוך יותר לקוחות אונליין.' },
      { title: 'ארגונים', desc: 'פתרונות מותאמים להתרחבות וטרנספורמציה דיגיטלית.' },
      { title: 'מסחר אלקטרוני', desc: 'חוויות קנייה חלקות לקהל גלובלי.' },
    ]
  },
  benefitsTitle: {
    en: 'Benefits of Our Web Development Services',
    ar: 'فوائد خدمات تطوير الويب لدينا',
    he: 'היתרונות של שירותי פיתוח האתרים שלנו'
  },
  benefits: {
    en: [
      "Responsive & Mobile-Friendly",
      "Scalable Architecture",
      "Enhanced User Experience",
      "SEO & Performance Optimized",
      "Secure & Reliable",
      "Future-Ready Technologies",
    ],
    ar: [
      "متجاوب وصديق للجوال",
      "بنية قابلة للتوسع",
      "تجربة مستخدم محسنة",
      "محسن للأداء وSEO",
      "آمن وموثوق",
      "تقنيات جاهزة للمستقبل",
    ],
    he: [
      "רספונסיבי וידידותי לנייד",
      "ארכיטקטורה ניתנת להרחבה",
      "חווית משתמש משופרת",
      "אופטימיזציה ל-SEO וביצועים",
      "מאובטח ואמין",
      "טכנולוגיות מוכנות לעתיד",
    ]
  },
  faqTitle: {
    en: 'Frequently Asked Questions',
    ar: 'الأسئلة الشائعة',
    he: 'שאלות נפוצות'
  },
  faqs: {
    en: [
      {
        question: "What types of websites do you develop?",
        answer: "We build everything from static business websites, dynamic web apps, to complex enterprise solutions tailored to your brand and goals."
      },
      {
        question: "Do you provide mobile-responsive websites?",
        answer: "Absolutely! All of our websites are fully responsive, ensuring a smooth experience across devices and screen sizes."
      },
      {
        question: "Can you integrate third-party tools and APIs?",
        answer: "Yes, we specialize in integrating APIs, payment gateways, CRMs, and other third-party solutions into your web applications."
      },
      {
        question: "Do you provide SEO-friendly websites?",
        answer: "Yes, our websites follow SEO best practices so your business ranks higher and reaches the right audience."
      },
      {
        question: "Do you offer maintenance and support?",
        answer: "Yes, we provide ongoing maintenance, security updates, and performance monitoring to keep your website running smoothly."
      },
      {
        question: "How long does it take to develop a website?",
        answer: "Timelines vary depending on project complexity, but we ensure efficient delivery without compromising quality."
      }
    ],
    ar: [
      {
        question: "ما أنواع المواقع التي تطورونها؟",
        answer: "نقوم ببناء كل شيء من مواقع الأعمال الثابتة، وتطبيقات الويب الديناميكية، إلى حلول المؤسسات المعقدة المصممة خصيصًا لعلامتك التجارية وأهدافك."
      },
      {
        question: "هل تقدمون مواقع متجاوبة مع الجوال؟",
        answer: "بالتأكيد! جميع مواقعنا متجاوبة بالكامل، لضمان تجربة سلسة عبر الأجهزة وأحجام الشاشات."
      },
      {
        question: "هل يمكنكم دمج أدوات الطرف الثالث وواجهات البرمجة؟",
        answer: "نعم، نحن متخصصون في دمج واجهات البرمجة، بوابات الدفع، أنظمة إدارة العملاء، وغيرها من الحلول في تطبيقات الويب الخاصة بك."
      },
      {
        question: "هل تقدمون مواقع صديقة لمحركات البحث؟",
        answer: "نعم، مواقعنا تتبع أفضل ممارسات SEO حتى تحتل أعمالك مرتبة أعلى وتصل للجمهور المناسب."
      },
      {
        question: "هل تقدمون الصيانة والدعم؟",
        answer: "نعم، نقدم صيانة مستمرة، تحديثات أمنية، ومراقبة الأداء للحفاظ على تشغيل موقعك بسلاسة."
      },
      {
        question: "كم يستغرق تطوير الموقع؟",
        answer: "تختلف الجداول الزمنية حسب تعقيد المشروع، لكننا نضمن التسليم بكفاءة دون المساس بالجودة."
      }
    ],
    he: [
      {
        question: "איזה סוגי אתרים אתם מפתחים?",
        answer: "אנו בונים הכל מאתרים עסקיים סטטיים, אפליקציות אינטרנט דינמיות ועד פתרונות ארגוניים מורכבים המותאמים למותג ולמטרות שלך."
      },
      {
        question: "האם אתם מספקים אתרים רספונסיביים לנייד?",
        answer: "בהחלט! כל האתרים שלנו רספונסיביים לחלוטין, ומבטיחים חוויה חלקה בכל המכשירים והמסכים."
      },
      {
        question: "האם אתם יכולים לשלב כלים ו-API צד שלישי?",
        answer: "כן, אנו מתמחים באינטגרציה של API, שערי תשלום, CRM ועוד פתרונות צד שלישי לאפליקציות האינטרנט שלך."
      },
      {
        question: "האם אתם מספקים אתרים ידידותיים ל-SEO?",
        answer: "כן, האתרים שלנו עומדים בסטנדרטים של SEO כדי שהעסק שלך ידורג גבוה יותר ויגיע לקהל הנכון."
      },
      {
        question: "האם אתם מציעים תחזוקה ותמיכה?",
        answer: "כן, אנו מספקים תחזוקה שוטפת, עדכוני אבטחה ומעקב ביצועים כדי לשמור על האתר שלך פועל בצורה חלקה."
      },
      {
        question: "כמה זמן לוקח לפתח אתר?",
        answer: "הזמנים משתנים לפי מורכבות הפרויקט, אך אנו מבטיחים אספקה יעילה ללא פשרות באיכות."
      }
    ]
  },
  ctaTitle: {
    en: 'Ready to <span class="text-[#fff]">Transform</span> Your Business with Web Development?',
    ar: 'هل أنت مستعد <span class="text-[#fff]">لتحويل</span> عملك بتطوير الويب؟',
    he: 'מוכן <span class="text-[#fff]">להפוך</span> את העסק שלך עם פיתוח אתרים?'
  },
  ctaDesc: {
    en: 'Partner with us to unlock innovative web solutions that empower smarter decisions, automate workflows, and accelerate growth. Let’s build the future, together.',
    ar: 'تعاون معنا لفتح حلول ويب مبتكرة تمكّن اتخاذ قرارات أكثر ذكاءً، وأتمتة سير العمل، وتسريع النمو. دعنا نبني المستقبل معًا.',
    he: 'שתף פעולה איתנו כדי לפתוח פתרונות אינטרנט חדשניים שמעצימים החלטות חכמות, אוטומציה של תהליכים והאצת צמיחה. בוא נבנה את העתיד יחד.'
  },
  ctaBtn: {
    en: 'Get Started Today',
    ar: 'ابدأ اليوم',
    he: 'התחל היום'
  }
};

export default function WebDevServicePage() {
  const [openIndex, setOpenIndex] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme') || 'light';
      setTheme(storedTheme);
      const handleThemeChange = () => {
        const newTheme = localStorage.getItem('theme') || 'light';
        setTheme(newTheme);
      };
      window.addEventListener('theme-changed', handleThemeChange);
      window.addEventListener('storage', handleThemeChange);
      return () => {
        window.removeEventListener('theme-changed', handleThemeChange);
        window.removeEventListener('storage', handleThemeChange);
      };
    }
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { language, isRTL } = useLanguage();

  return (
    <div className={theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className={
        `relative w-full h-screen md:h-screen grid place-items-center text-center overflow-hidden ` +
        (theme === 'dark' ? 'text-white' : 'text-white')
      }>
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={web}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Web Development Hero Background Video"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" dangerouslySetInnerHTML={{ __html: webTranslations.heroTitle[language] }}></h1>
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: webTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Service Includes Section */}
      <section className={theme === 'dark' ? 'bg-[#181818] py-16' : 'bg-[#00bfff] py-16'}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">
          <div className="flex justify-center">
            <img src={w1} alt="Web Development Services" className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full" />
          </div>
          <div>
            <h2 className={
              `text-2xl sm:text-3xl md:text-4xl font-bold mb-8 break-words leading-tight ` +
              (theme === 'dark' ? 'text-[#00bfff]' : 'text-[#fff]')
            } dangerouslySetInnerHTML={{ __html: webTranslations.serviceTitle[language] }}></h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {webTranslations.serviceList[language].map((item, idx) => (
                <li className="flex items-center" key={item}>
                  <span className={theme === 'dark' ? 'w-3 h-3 bg-[#fff] rounded-full mr-3' : 'w-3 h-3 bg-[#000] rounded-full mr-3'}></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Who It's For Section */}
      <section className={theme === 'dark' ? 'bg-[#222] py-16' : 'bg-[#e6f7ff] py-16'}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" dangerouslySetInnerHTML={{ __html: webTranslations.whoTitle[language] }}></h2>
            <p className={(theme === 'dark' ? 'text-lg text-gray-200 mb-6' : 'text-lg text-gray-700 mb-6') + ' text-justify'} dangerouslySetInnerHTML={{ __html: webTranslations.whoDesc[language] }}></p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {webTranslations.whoCards[language].map((card, idx) => (
              <div className={theme === 'dark' ? 'p-6 bg-[#181818] rounded-2xl shadow-md hover:shadow-lg transition' : 'p-6 bg-[#fdfcf9] rounded-2xl shadow-md hover:shadow-lg transition'} key={card.title}>
                <h3 className="text-xl font-semibold mb-2 text-[#00bfff]">{card.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${w2})` }}>
        <div className={theme === 'dark' ? 'absolute inset-0 bg-[#181818]/80' : 'absolute inset-0 bg-[#00bfff]/70'}></div>
        <div className={theme === 'dark' ? 'relative z-10 max-w-7xl mx-auto px-6 text-center text-white' : 'relative z-10 max-w-7xl mx-auto px-6 text-center text-white'}>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg" dangerouslySetInnerHTML={{ __html: webTranslations.benefitsTitle[language] }}></h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {webTranslations.benefits[language].map((benefit, index) => (
              <div key={index} className={theme === 'dark' ? 'bg-[#222] text-white backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition' : 'bg-white text-black backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition'}>
                <h3 className="text-xl font-semibold mb-3">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className={theme === 'dark' ? 'bg-[#181818] py-16' : 'bg-gray-50 py-16'}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#00bfff] mb-12" dangerouslySetInnerHTML={{ __html: webTranslations.faqTitle[language] }}></h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {webTranslations.faqs[language].map((faq, index) => (
              <div
                key={index}
                className={theme === 'dark' ? 'bg-[#222] text-white rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg' : 'bg-white text-black rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg'}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="text-[#00bfff] font-bold text-xl">
                    {openIndex === index ? "-" : "+"}
                  </span>
                </div>
                {openIndex === index && (
                  <p className={theme === 'dark' ? 'mt-4 text-gray-300' : 'mt-4 text-gray-600'}>{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className={theme === 'dark' ? 'bg-[#000] py-20' : 'bg-[#00bfff] py-20'}>
        <div className="max-w-7xl mx-auto grid  lg:grid-cols-2 gap-10 items-center px-6">
          <div className="space-y-6 flex flex-col justify-center h-full">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight" dangerouslySetInnerHTML={{ __html: webTranslations.ctaTitle[language] }}></h2>
            <p className={theme === 'dark' ? 'text-lg text-gray-200' : 'text-lg text-gray-700'}>{webTranslations.ctaDesc[language]}</p>
            <button className="px-8 py-4 bg-[#fff] text-black font-semibold rounded-xl shadow-md hover:bg-[#0099cc] transition self-start lg:self-auto">
              {webTranslations.ctaBtn[language]}
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img
              src={w3}
              alt="Web CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

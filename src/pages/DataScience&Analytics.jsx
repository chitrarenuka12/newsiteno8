import React, { useState } from "react";
import dataHero from "../assets/crypto.mp4";
import d1 from "../assets/b1.avif";
import d2 from "../assets/b2.jpeg";
import d3 from "../assets/b3.jpeg";
import { useLanguage } from '../context/LanguageContext';

const dataTranslations = {
  heroTitle: {
    en: 'Unlocking the Future with <span style="color: #00bfff">Data Science</span>',
    ar: 'فتح آفاق المستقبل مع <span style=\"color: #00bfff\">علم البيانات</span>',
    he: 'פותחים את העתיד עם <span style=\"color: #00bfff\">מדעי הנתונים</span>'
  },
  heroDesc: {
    en: 'We deliver predictive analytics, advanced visualizations, and actionable insights to help organizations thrive in a data-driven world.',
    ar: 'نقدم تحليلات تنبؤية، تصورات متقدمة، ورؤى قابلة للتنفيذ لمساعدة المؤسسات على النجاح في عالم قائم على البيانات.',
    he: 'אנו מספקים אנליטיקה חזויה, ויזואליזציות מתקדמות ותובנות מעשיות כדי לעזור לארגונים להצליח בעולם מונע נתונים.'
  },
  serviceTitle: {
    en: 'What Our Data Science Service Includes',
    ar: 'ما الذي تتضمنه خدمات علم البيانات لدينا',
    he: 'מה כוללות שירותי מדעי הנתונים שלנו'
  },
  serviceList: {
    en: [
      'Data Collection & Cleaning',
      'Predictive & Prescriptive Analytics',
      'Data Visualization & Dashboards',
      'Big Data Processing',
      'Machine Learning Model Building',
      'Real-time Data Analytics',
    ],
    ar: [
      'جمع وتنظيف البيانات',
      'تحليلات تنبؤية ووصفية',
      'تصور البيانات ولوحات المعلومات',
      'معالجة البيانات الضخمة',
      'بناء نماذج تعلم الآلة',
      'تحليلات البيانات في الوقت الحقيقي',
    ],
    he: [
      'איסוף וניקוי נתונים',
      'אנליטיקה חזויה ותיאורית',
      'ויזואליזציה של נתונים ולוחות מחוונים',
      'עיבוד נתוני עתק',
      'בניית מודלים של למידת מכונה',
      'אנליטיקה בזמן אמת',
    ]
  },
  whoTitle: {
    en: "Who It's For?",
    ar: 'لمن هذه الخدمات؟',
    he: 'למי זה מיועד?'
  },
  whoDesc: {
    en: 'Our <span class="font-semibold" style="color: #00bfff">Data Science solutions</span> empower organizations to make smarter decisions, uncover trends, and transform raw data into actionable strategies. From healthcare to finance, retail to education, we help you leverage data for growth and innovation.',
    ar: 'حلول <span class="font-semibold" style="color: #00bfff">علم البيانات</span> لدينا تمكن المؤسسات من اتخاذ قرارات أكثر ذكاءً، واكتشاف الاتجاهات، وتحويل البيانات الخام إلى استراتيجيات قابلة للتنفيذ. من الرعاية الصحية إلى المالية، ومن البيع بالتجزئة إلى التعليم، نساعدك على الاستفادة من البيانات للنمو والابتكار.',
    he: 'הפתרונות שלנו ל-<span class="font-semibold" style="color: #00bfff">מדעי הנתונים</span> מאפשרים לארגונים לקבל החלטות חכמות יותר, לגלות מגמות ולהפוך נתונים גולמיים לאסטרטגיות מעשיות. מבריאות ועד פיננסים, קמעונאות וחינוך, אנו עוזרים לכם לנצל נתונים לצמיחה וחדשנות.'
  },
  whoCards: {
    en: [
      { title: 'Healthcare', desc: 'Improve patient outcomes and operational efficiency.' },
      { title: 'Finance', desc: 'Drive smarter investments and risk management.' },
      { title: 'Retail', desc: 'Personalize customer experiences and optimize inventory.' },
      { title: 'Education', desc: 'Enhance learning outcomes and resource allocation.' },
    ],
    ar: [
      { title: 'الرعاية الصحية', desc: 'تحسين نتائج المرضى وكفاءة العمليات.' },
      { title: 'المالية', desc: 'اتخاذ قرارات استثمارية أكثر ذكاءً وإدارة المخاطر.' },
      { title: 'التجزئة', desc: 'تخصيص تجارب العملاء وتحسين المخزون.' },
      { title: 'التعليم', desc: 'تعزيز نتائج التعلم وتوزيع الموارد.' },
    ],
    he: [
      { title: 'בריאות', desc: 'שיפור תוצאות מטופלים ויעילות תפעולית.' },
      { title: 'פיננסים', desc: 'השקעות חכמות יותר וניהול סיכונים.' },
      { title: 'קמעונאות', desc: 'התאמת חוויות לקוח ואופטימיזציה של מלאי.' },
      { title: 'חינוך', desc: 'שיפור תוצאות למידה והקצאת משאבים.' },
    ]
  },
  benefitsTitle: {
    en: 'Benefits of Our Data Science Services',
    ar: 'فوائد خدمات علم البيانات لدينا',
    he: 'היתרונות של שירותי מדעי הנתונים שלנו'
  },
  benefits: {
    en: [
      "Smarter Decision-Making",
      "Process Automation",
      "Customer Insights",
      "Predictive Forecasting",
      "Cost Optimization",
      "Enhanced Productivity",
    ],
    ar: [
      "اتخاذ قرارات أكثر ذكاءً",
      "أتمتة العمليات",
      "رؤى العملاء",
      "التنبؤ بالمستقبل",
      "تحسين التكاليف",
      "زيادة الإنتاجية",
    ],
    he: [
      "קבלת החלטות חכמה יותר",
      "אוטומציה של תהליכים",
      "תובנות לקוח",
      "חיזוי מגמות",
      "אופטימיזציה של עלויות",
      "שיפור פרודוקטיביות",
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
        question: "What is Data Science used for?",
        answer: "Data Science helps in extracting insights from structured and unstructured data, enabling smarter decisions in industries like finance, healthcare, retail, and more."
      },
      {
        question: "Do you offer end-to-end Data Science services?",
        answer: "Yes, we handle the full lifecycle from data collection, cleaning, analysis, modeling, visualization, and deployment."
      },
      {
        question: "How do you ensure data quality?",
        answer: "We use advanced preprocessing, cleansing, and validation techniques to ensure data integrity and accuracy for reliable results."
      },
      {
        question: "Can Data Science improve my business performance?",
        answer: "Absolutely! It provides insights that enhance customer engagement, optimize processes, reduce costs, and predict future trends."
      },
      {
        question: "Do you provide real-time analytics solutions?",
        answer: "Yes, we design real-time dashboards and analytics systems to monitor key metrics and make proactive decisions."
      },
      {
        question: "Is ongoing support available?",
        answer: "Of course. We offer continuous monitoring, updates, and enhancements to keep your solutions relevant and impactful."
      }
    ],
    ar: [
      {
        question: "ما هو استخدام علم البيانات؟",
        answer: "يساعد علم البيانات في استخراج الرؤى من البيانات المهيكلة وغير المهيكلة، مما يمكّن من اتخاذ قرارات أكثر ذكاءً في الصناعات مثل المالية، الرعاية الصحية، البيع بالتجزئة، والمزيد."
      },
      {
        question: "هل تقدمون خدمات علم البيانات من البداية للنهاية؟",
        answer: "نعم، نتولى دورة الحياة الكاملة من جمع البيانات، التنظيف، التحليل، النمذجة، التصور، والنشر."
      },
      {
        question: "كيف تضمنون جودة البيانات؟",
        answer: "نستخدم تقنيات معالجة مسبقة وتنظيف وتحقق متقدمة لضمان سلامة البيانات ودقتها للحصول على نتائج موثوقة."
      },
      {
        question: "هل يمكن لعلم البيانات تحسين أداء عملي؟",
        answer: "بالتأكيد! يوفر رؤى تعزز تفاعل العملاء، وتحسن العمليات، وتقلل التكاليف، وتتنبأ بالاتجاهات المستقبلية."
      },
      {
        question: "هل تقدمون حلول تحليلات في الوقت الحقيقي؟",
        answer: "نعم، نصمم لوحات معلومات وأنظمة تحليلات في الوقت الحقيقي لمراقبة المقاييس الرئيسية واتخاذ قرارات استباقية."
      },
      {
        question: "هل يتوفر دعم مستمر؟",
        answer: "بالطبع. نقدم مراقبة مستمرة وتحديثات وتحسينات للحفاظ على حلولك ذات صلة وفعالية."
      }
    ],
    he: [
      {
        question: "למה משמשים מדעי הנתונים?",
        answer: "מדעי הנתונים מסייעים להפיק תובנות מנתונים מובנים ולא מובנים, ומאפשרים קבלת החלטות חכמה יותר בענפים כמו פיננסים, בריאות, קמעונאות ועוד."
      },
      {
        question: "האם אתם מציעים שירותי מדעי נתונים מקצה לקצה?",
        answer: "כן, אנו מטפלים בכל מחזור החיים מאיסוף נתונים, ניקוי, ניתוח, בניית מודלים, ויזואליזציה ופריסה."
      },
      {
        question: "איך אתם מבטיחים איכות נתונים?",
        answer: "אנו משתמשים בטכניקות עיבוד מוקדם, ניקוי ואימות מתקדמות כדי להבטיח שלמות ודיוק נתונים לתוצאות אמינות."
      },
      {
        question: "האם מדעי הנתונים יכולים לשפר את ביצועי העסק שלי?",
        answer: "בהחלט! זה מספק תובנות שמגבירות מעורבות לקוחות, מייעלות תהליכים, מפחיתות עלויות ומנבאות מגמות עתידיות."
      },
      {
        question: "האם אתם מספקים פתרונות אנליטיקה בזמן אמת?",
        answer: "כן, אנו מעצבים לוחות מחוונים ומערכות אנליטיקה בזמן אמת לניטור מדדים מרכזיים ולקבלת החלטות יזומות."
      },
      {
        question: "האם יש תמיכה מתמשכת?",
        answer: "בהחלט. אנו מציעים ניטור, עדכונים ושיפורים מתמשכים כדי לשמור על הרלוונטיות וההשפעה של הפתרונות שלך."
      }
    ]
  },
  ctaTitle: {
    en: 'Ready to <span style="color: #fff">Transform</span> Your Business with Data Science?',
    ar: 'هل أنت مستعد <span style=\"color: #fff\">لتحويل</span> عملك باستخدام علم البيانات؟',
    he: 'מוכן <span style=\"color: #fff\">להפוך</span> את העסק שלך עם מדעי הנתונים?'
  },
  ctaDesc: {
    en: "Partner with us to uncover hidden patterns, optimize processes, and build data-driven strategies that transform your business. Let’s unlock the power of your data, together.",
    ar: "تعاون معنا لاكتشاف الأنماط المخفية، وتحسين العمليات، وبناء استراتيجيات قائمة على البيانات لتحويل عملك. دعنا نطلق قوة بياناتك معًا.",
    he: "שתף פעולה איתנו כדי לגלות דפוסים נסתרים, לייעל תהליכים ולבנות אסטרטגיות מונעות נתונים שישנו את העסק שלך. בוא נפתח יחד את כוח הנתונים שלך."
  },
  ctaBtn: {
    en: 'Get Started Today',
    ar: 'ابدأ اليوم',
    he: 'התחל היום'
  }
};

export default function DataSciencePage() {
  // Theme state synced with Header
  const [theme, setTheme] = useState('light');
  React.useEffect(() => {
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
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { language, isRTL } = useLanguage();

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-full h-screen md:h-screen grid place-items-center text-center overflow-hidden" style={{ color: theme === 'dark' ? '#fff' : '#222' }}>
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={dataHero}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Data Science Hero Background Video"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: dataTranslations.heroTitle[language] }}></h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: dataTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Service Includes Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">
          <div className="flex justify-center">
            <img src={d1} alt="Data Science Services" className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 break-words leading-tight" style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: dataTranslations.serviceTitle[language] }}></h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {dataTranslations.serviceList[language].map((item, idx) => (
                <li className="flex items-center" key={item}>
                  <span className={`w-3 h-3 rounded-full mr-3 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Who It's For Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`}> 
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#00bfff' : '#222' }} dangerouslySetInnerHTML={{ __html: dataTranslations.whoTitle[language] }}></h2>
            <p className={`text-lg mb-6 text-justify ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`} dangerouslySetInnerHTML={{ __html: dataTranslations.whoDesc[language] }}></p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {dataTranslations.whoCards[language].map((card, idx) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ` + (theme === 'dark' ? 'bg-[#222]' : 'bg-[#fdfcf9]')}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${d2})` }}>
        <div className="absolute inset-0" style={{ background: theme === 'dark' ? 'rgba(0,191,255,0.7)' : 'rgba(0,191,255,0.7)' }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center" style={{ color: '#fff' }}>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg" dangerouslySetInnerHTML={{ __html: dataTranslations.benefitsTitle[language] }}></h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {dataTranslations.benefits[language].map((benefit, index) => (
              <div key={index} className={`backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition ` + (theme === 'dark' ? 'bg-[#222] text-white' : 'bg-white text-black')}>
                <h3 className="text-xl font-semibold mb-3">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-gray-50'}`}> 
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#00bfff' }} dangerouslySetInnerHTML={{ __html: dataTranslations.faqTitle[language] }}></h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {dataTranslations.faqs[language].map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg ` + (theme === 'dark' ? 'bg-[#222] text-white' : 'bg-white text-black')}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="font-bold text-xl" style={{ color: '#00bfff' }}>
                    {openIndex === index ? "-" : "+"}
                  </span>
                </div>
                {openIndex === index && (
                  <p className={theme === 'dark' ? 'mt-4 text-gray-200' : 'mt-4 text-gray-600'}>{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-7xl mx-auto grid  lg:grid-cols-2 gap-10 items-center px-6">
          <div className="space-y-6 flex flex-col justify-center h-full">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" dangerouslySetInnerHTML={{ __html: dataTranslations.ctaTitle[language] }}></h2>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{dataTranslations.ctaDesc[language]}</p>
          <button className={
            `px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ` +
            (theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#fff] text-black hover:bg-[#0099cc]')
          }>
            {dataTranslations.ctaBtn[language]}
          </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img
              src={d3}
              alt="Data Science CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

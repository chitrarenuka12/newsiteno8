import React, { useState } from "react";
import cloudHero from "../assets/cloud.mp4";
import c1 from "../assets/c1.jpg";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.avif";
import { useLanguage } from '../context/LanguageContext';

const cloudTranslations = {
  heroTitle: {
    en: 'Accelerate Innovation with <span style="color: #00bfff">Cloud Computing & DevOps</span>',
    ar: 'عزز الابتكار مع <span style="color: #00bfff">الحوسبة السحابية وDevOps</span>',
    he: 'האץ חדשנות עם <span style="color: #00bfff">מחשוב ענן ו-DevOps</span>'
  },
  heroDesc: {
    en: 'We deliver scalable cloud solutions and DevOps automation to help organizations innovate, optimize, and grow in the digital era.',
    ar: 'نقدم حلول سحابية قابلة للتوسع وأتمتة DevOps لمساعدة المؤسسات على الابتكار، التحسين، والنمو في العصر الرقمي.',
    he: 'אנו מספקים פתרונות ענן ניתנים להרחבה ואוטומציה של DevOps כדי לסייע לארגונים לחדש, לייעל ולצמוח בעידן הדיגיטלי.'
  },
  serviceTitle: {
    en: 'What Our Cloud & DevOps Service Includes',
    ar: 'ما الذي تتضمنه خدمات الحوسبة السحابية وDevOps لدينا',
    he: 'מה כוללות שירותי מחשוב ענן ו-DevOps שלנו'
  },
  serviceList: {
    en: [
      'Cloud Migration & Modernization',
      'DevOps Automation & CI/CD',
      'Infrastructure as Code',
      'Multi-Cloud & Hybrid Solutions',
      'Security & Compliance',
      'Ongoing Cloud Management',
    ],
    ar: [
      'ترحيل وتحديث السحابة',
      'أتمتة DevOps وCI/CD',
      'البنية التحتية ككود',
      'حلول متعددة السحابة وهجينة',
      'الأمان والامتثال',
      'إدارة السحابة المستمرة',
    ],
    he: [
      'הגירה ומודרניזציה לענן',
      'אוטומציה של DevOps ו-CI/CD',
      'תשתית כקוד',
      'פתרונות ענן מרובים והיברידיים',
      'אבטחה וציות',
      'ניהול ענן מתמשך',
    ]
  },
  whoTitle: {
    en: "Who It's For?",
    ar: 'لمن هذه الخدمات؟',
    he: 'למי זה מיועד?'
  },
  whoDesc: {
    en: 'Our <span class="font-semibold" style="color: #00bfff">Cloud Computing & DevOps solutions</span> empower organizations to scale, innovate, and deliver faster. From startups to enterprises, we help you leverage the cloud for agility and growth.',
    ar: 'حلول <span class="font-semibold" style="color: #00bfff">الحوسبة السحابية وDevOps</span> لدينا تمكن المؤسسات من التوسع، الابتكار، والتسليم بشكل أسرع. من الشركات الناشئة إلى المؤسسات الكبيرة، نساعدك على الاستفادة من السحابة لتحقيق المرونة والنمو.',
    he: 'הפתרונות שלנו ל-<span class="font-semibold" style="color: #00bfff">מחשוב ענן ו-DevOps</span> מאפשרים לארגונים להתרחב, לחדש ולספק מהר יותר. מסטארטאפים ועד ארגונים גדולים, אנו עוזרים לכם לנצל את הענן לגמישות ולצמיחה.'
  },
  whoCards: {
    en: [
      { title: 'Startups', desc: 'Launch and scale quickly with cloud agility.' },
      { title: 'Enterprises', desc: 'Optimize operations and accelerate delivery.' },
      { title: 'E-commerce', desc: 'Deliver seamless shopping experiences at scale.' },
      { title: 'Healthcare', desc: 'Secure patient data and enable remote care.' },
    ],
    ar: [
      { title: 'الشركات الناشئة', desc: 'انطلق وتوسع بسرعة مع مرونة السحابة.' },
      { title: 'المؤسسات', desc: 'حسّن العمليات وسرّع التسليم.' },
      { title: 'التجارة الإلكترونية', desc: 'قدم تجارب تسوق سلسة على نطاق واسع.' },
      { title: 'الرعاية الصحية', desc: 'أمّن بيانات المرضى وفعّل الرعاية عن بُعد.' },
    ],
    he: [
      { title: 'סטארטאפים', desc: 'השקה והתרחבות מהירה עם גמישות הענן.' },
      { title: 'ארגונים', desc: 'ייעול תהליכים והאצת אספקה.' },
      { title: 'מסחר אלקטרוני', desc: 'ספקו חוויות קנייה חלקות בקנה מידה.' },
      { title: 'בריאות', desc: 'אבטחו נתוני מטופלים ואפשרו טיפול מרחוק.' },
    ]
  },
  benefitsTitle: {
    en: 'Benefits of Our Cloud & DevOps Services',
    ar: 'فوائد خدمات الحوسبة السحابية وDevOps لدينا',
    he: 'היתרונות של שירותי מחשוב ענן ו-DevOps שלנו'
  },
  benefits: {
    en: [
      "Scalability & Flexibility",
      "Faster Time-to-Market",
      "Cost Optimization",
      "Enhanced Security",
      "Continuous Delivery",
      "Future-Ready Infrastructure",
    ],
    ar: [
      "القابلية للتوسع والمرونة",
      "سرعة الوصول للسوق",
      "تحسين التكاليف",
      "تعزيز الأمان",
      "التسليم المستمر",
      "بنية تحتية جاهزة للمستقبل",
    ],
    he: [
      "יכולת התרחבות וגמישות",
      "זמן הגעה לשוק מהיר יותר",
      "אופטימיזציה של עלויות",
      "אבטחה מוגברת",
      "אספקה רציפה",
      "תשתית מוכנה לעתיד",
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
        question: "What is Cloud Computing?",
        answer: "Cloud computing delivers scalable IT resources and services over the internet, enabling flexibility, efficiency, and cost savings."
      },
      {
        question: "Do you offer DevOps automation?",
        answer: "Yes, we implement CI/CD pipelines, infrastructure as code, and automated deployments for faster, reliable software delivery."
      },
      {
        question: "Can you migrate my business to the cloud?",
        answer: "Absolutely! We provide seamless cloud migration, modernization, and optimization for businesses of all sizes."
      },
      {
        question: "Do you support multi-cloud and hybrid environments?",
        answer: "Yes, we architect and manage multi-cloud and hybrid solutions for maximum flexibility and resilience."
      },
      {
        question: "Is security and compliance included?",
        answer: "We ensure robust security, monitoring, and compliance for all cloud and DevOps solutions."
      },
      {
        question: "Do you provide ongoing cloud management?",
        answer: "We offer continuous monitoring, optimization, and support to keep your cloud infrastructure running smoothly."
      }
    ],
    ar: [
      {
        question: "ما هي الحوسبة السحابية؟",
        answer: "الحوسبة السحابية توفر موارد وخدمات تقنية المعلومات القابلة للتوسع عبر الإنترنت، مما يتيح المرونة والكفاءة وتوفير التكاليف."
      },
      {
        question: "هل تقدمون أتمتة DevOps؟",
        answer: "نعم، نقوم بتنفيذ خطوط CI/CD والبنية التحتية ككود والنشر التلقائي لتسليم البرمجيات بسرعة وموثوقية."
      },
      {
        question: "هل يمكنكم نقل أعمالي إلى السحابة؟",
        answer: "بالتأكيد! نقدم ترحيل سحابي سلس وتحديث وتحسين لجميع أنواع الأعمال."
      },
      {
        question: "هل تدعمون بيئات متعددة السحابة وهجينة؟",
        answer: "نعم، نقوم بتصميم وإدارة حلول متعددة السحابة وهجينة لتحقيق أقصى قدر من المرونة والموثوقية."
      },
      {
        question: "هل الأمان والامتثال مشمولان؟",
        answer: "نضمن أمانًا قويًا ومراقبة وامتثالًا لجميع حلول السحابة وDevOps."
      },
      {
        question: "هل تقدمون إدارة سحابة مستمرة؟",
        answer: "نقدم مراقبة وتحسين ودعم مستمر للحفاظ على تشغيل البنية التحتية السحابية بسلاسة."
      }
    ],
    he: [
      {
        question: "מה זה מחשוב ענן?",
        answer: "מחשוב ענן מספק משאבי IT ושירותים ניתנים להרחבה דרך האינטרנט, ומאפשר גמישות, יעילות וחיסכון בעלויות."
      },
      {
        question: "האם אתם מציעים אוטומציה של DevOps?",
        answer: "כן, אנו מיישמים CI/CD, תשתית כקוד ופריסות אוטומטיות לאספקת תוכנה מהירה ואמינה."
      },
      {
        question: "האם תוכלו להעביר את העסק שלי לענן?",
        answer: "בהחלט! אנו מספקים הגירה, מודרניזציה ואופטימיזציה לענן לעסקים בכל הגדלים."
      },
      {
        question: "האם אתם תומכים בסביבות ענן מרובות והיברידיות?",
        answer: "כן, אנו מתכננים ומנהלים פתרונות ענן מרובים והיברידיים לגמישות ועמידות מרבית."
      },
      {
        question: "האם אבטחה וציות כלולים?",
        answer: "אנו מבטיחים אבטחה חזקה, ניטור וציות לכל פתרונות הענן ו-DevOps."
      },
      {
        question: "האם אתם מספקים ניהול ענן מתמשך?",
        answer: "אנו מציעים ניטור, אופטימיזציה ותמיכה מתמשכת לשמירה על תשתית הענן שלכם פועלת בצורה חלקה."
      }
    ]
  },
  ctaTitle: {
    en: 'Ready to <span style="color: #fff">Scale</span> with Cloud & DevOps?',
    ar: 'هل أنت مستعد <span style="color: #fff">للتوسع</span> مع الحوسبة السحابية وDevOps؟',
    he: 'מוכן <span style="color: #fff">להתרחב</span> עם מחשוב ענן ו-DevOps?'
  },
  ctaDesc: {
    en: "Partner with us to unlock cloud agility, automate delivery, and future-proof your business. Let's build your cloud journey, together.",
    ar: "تعاون معنا لتحقيق مرونة السحابة، أتمتة التسليم، وضمان مستقبل أعمالك. دعنا نبني رحلتك السحابية معًا.",
    he: "שתף פעולה איתנו כדי להשיג גמישות ענן, אוטומציה של אספקה ולהבטיח את עתיד העסק שלך. בוא נבנה יחד את מסע הענן שלך."
  },
  ctaBtn: {
    en: 'Get Started Today',
    ar: 'ابدأ اليوم',
    he: 'התחל היום'
  }
};

export default function CloudComputingPage() {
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
          src={cloudHero}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Cloud Computing Hero Background Video"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: cloudTranslations.heroTitle[language] }}></h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: cloudTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Service Includes Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">
          <div className="flex justify-center">
            <img src={c1} alt="Cloud Computing Services" className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 break-words leading-tight" style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: cloudTranslations.serviceTitle[language] }}></h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {cloudTranslations.serviceList[language].map((item, idx) => (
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
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#00bfff' : '#222' }} dangerouslySetInnerHTML={{ __html: cloudTranslations.whoTitle[language] }}></h2>
            <p className={`text-lg mb-6 text-justify ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`} dangerouslySetInnerHTML={{ __html: cloudTranslations.whoDesc[language] }}></p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {cloudTranslations.whoCards[language].map((card, idx) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ` + (theme === 'dark' ? 'bg-[#222]' : 'bg-[#fdfcf9]')}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${c2})` }}>
        <div className="absolute inset-0" style={{ background: theme === 'dark' ? 'rgba(0,191,255,0.7)' : 'rgba(0,191,255,0.7)' }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center" style={{ color: '#fff' }}>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg" dangerouslySetInnerHTML={{ __html: cloudTranslations.benefitsTitle[language] }}></h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {cloudTranslations.benefits[language].map((benefit, index) => (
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#00bfff' }} dangerouslySetInnerHTML={{ __html: cloudTranslations.faqTitle[language] }}></h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {cloudTranslations.faqs[language].map((faq, index) => (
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
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" dangerouslySetInnerHTML={{ __html: cloudTranslations.ctaTitle[language] }}></h2>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
            {cloudTranslations.ctaDesc[language]}
          </p>
          <button className={
            `px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ` +
            (theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#fff] text-black hover:bg-[#0099cc]')
          }>
            {cloudTranslations.ctaBtn[language]}
          </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img
              src={c3}
              alt="Cloud Computing CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

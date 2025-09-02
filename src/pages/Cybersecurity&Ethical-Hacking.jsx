import React, { useState } from "react";
import ethicalHero from "../assets/ethical.mp4";
import e1 from "../assets/e1.jpeg";
import e2 from "../assets/e2 2.jpeg";
import e3 from "../assets/e3.jpeg";
import { useLanguage } from '../context/LanguageContext';

const cyberTranslations = {
  heroTitle: {
    en: 'Safeguarding Your Digital World with <span style="color: #00bfff">Cybersecurity & Ethical Hacking</span>',
    ar: 'حماية عالمك الرقمي مع <span style=\"color: #00bfff\">الأمن السيبراني والاختراق الأخلاقي</span>',
    he: 'מאבטחים את עולמך הדיגיטלי עם <span style=\"color: #00bfff\">סייבר והאקינג אתי</span>'
  },
  heroDesc: {
    en: 'We deliver advanced security solutions, ethical hacking, and proactive defense to protect your business from evolving cyber threats.',
    ar: 'نقدم حلول أمنية متقدمة، اختراق أخلاقي، ودفاع استباقي لحماية عملك من التهديدات السيبرانية المتطورة.',
    he: 'אנו מספקים פתרונות אבטחה מתקדמים, האקינג אתי והגנה פרואקטיבית כדי להגן על העסק שלך מאיומי סייבר מתפתחים.'
  },
  serviceTitle: {
    en: 'What Our Cybersecurity Service Includes',
    ar: 'ما الذي تتضمنه خدمات الأمن السيبراني لدينا',
    he: 'מה כוללות שירותי הסייבר שלנו'
  },
  serviceList: {
    en: [
      'Vulnerability Assessment & Penetration Testing',
      'Network & Endpoint Security',
      'Security Awareness Training',
      'Compliance & Risk Management',
      'Incident Response & Recovery',
      'Continuous Monitoring & Threat Intelligence',
    ],
    ar: [
      'تقييم الثغرات واختبار الاختراق',
      'أمن الشبكات والأجهزة الطرفية',
      'تدريب التوعية الأمنية',
      'الامتثال وإدارة المخاطر',
      'الاستجابة للحوادث والتعافي',
      'المراقبة المستمرة واستخبارات التهديدات',
    ],
    he: [
      'הערכת פגיעות ובדיקות חדירה',
      'אבטחת רשתות ונקודות קצה',
      'הדרכת מודעות אבטחה',
      'ציות וניהול סיכונים',
      'תגובה לאירועים ושיקום',
      'ניטור מתמשך ומודיעין איומים',
    ]
  },
  whoTitle: {
    en: "Who It's For?",
    ar: 'لمن هذه الخدمات؟',
    he: 'למי זה מיועד?'
  },
  whoDesc: {
    en: 'Our <span class="font-semibold" style="color: #00bfff">Cybersecurity & Ethical Hacking solutions</span> empower organizations to defend against cyber threats, ensure compliance, and build trust. From financial institutions to healthcare, retail to government, we help you stay secure and resilient.',
    ar: 'حلول <span class="font-semibold" style="color: #00bfff">الأمن السيبراني والاختراق الأخلاقي</span> لدينا تمكن المؤسسات من الدفاع ضد التهديدات السيبرانية، وضمان الامتثال، وبناء الثقة. من المؤسسات المالية إلى الرعاية الصحية، البيع بالتجزئة إلى الحكومة، نساعدك على البقاء آمنًا ومرنًا.',
    he: 'הפתרונות שלנו ל-<span class="font-semibold" style="color: #00bfff">סייבר והאקינג אתי</span> מאפשרים לארגונים להגן מפני איומי סייבר, להבטיח ציות ולבנות אמון. ממוסדות פיננסיים ועד בריאות, קמעונאות וממשל, אנו עוזרים לכם להישאר בטוחים ועמידים.'
  },
  whoCards: {
    en: [
      { title: 'Finance', desc: 'Protect sensitive data and transactions.' },
      { title: 'Healthcare', desc: 'Safeguard patient records and privacy.' },
      { title: 'Retail', desc: 'Secure customer data and payment systems.' },
      { title: 'Government', desc: 'Defend critical infrastructure and public services.' },
    ],
    ar: [
      { title: 'المالية', desc: 'حماية البيانات والمعاملات الحساسة.' },
      { title: 'الرعاية الصحية', desc: 'حماية سجلات المرضى وخصوصيتهم.' },
      { title: 'التجزئة', desc: 'تأمين بيانات العملاء وأنظمة الدفع.' },
      { title: 'الحكومة', desc: 'الدفاع عن البنية التحتية والخدمات العامة.' },
    ],
    he: [
      { title: 'פיננסים', desc: 'הגנה על נתונים ועסקאות רגישות.' },
      { title: 'בריאות', desc: 'הגנה על רשומות מטופלים ופרטיות.' },
      { title: 'קמעונאות', desc: 'אבטחת נתוני לקוחות ומערכות תשלום.' },
      { title: 'ממשל', desc: 'הגנה על תשתיות קריטיות ושירותים ציבוריים.' },
    ]
  },
  benefitsTitle: {
    en: 'Benefits of Our Cybersecurity Services',
    ar: 'فوائد خدمات الأمن السيبراني لدينا',
    he: 'היתרונות של שירותי הסייבר שלנו'
  },
  benefits: {
    en: [
      "Threat Prevention & Detection",
      "Regulatory Compliance",
      "Business Continuity",
      "Data Privacy & Protection",
      "Risk Reduction",
      "24/7 Security Monitoring",
    ],
    ar: [
      "منع واكتشاف التهديدات",
      "الامتثال التنظيمي",
      "استمرارية الأعمال",
      "خصوصية وحماية البيانات",
      "تقليل المخاطر",
      "مراقبة أمنية على مدار الساعة",
    ],
    he: [
      "מניעת ואיתור איומים",
      "ציות רגולטורי",
      "המשכיות עסקית",
      "פרטיות והגנת נתונים",
      "הפחתת סיכונים",
      "ניטור אבטחה 24/7",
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
        question: "What is Cybersecurity?",
        answer: "Cybersecurity protects systems, networks, and data from digital attacks, ensuring confidentiality, integrity, and availability."
      },
      {
        question: "What is Ethical Hacking?",
        answer: "Ethical hacking involves authorized testing of systems to identify vulnerabilities and strengthen security before malicious hackers can exploit them."
      },
      {
        question: "Do you offer penetration testing?",
        answer: "Yes, we provide comprehensive penetration testing to uncover and address security gaps in your infrastructure."
      },
      {
        question: "Can you help with compliance?",
        answer: "We assist organizations in meeting regulatory standards like GDPR, HIPAA, and PCI-DSS through robust security practices."
      },
      {
        question: "Do you provide incident response?",
        answer: "Absolutely! Our team offers rapid incident response and recovery to minimize damage and restore operations quickly."
      },
      {
        question: "Is ongoing monitoring available?",
        answer: "Yes, we offer continuous monitoring and threat intelligence to keep your systems secure around the clock."
      }
    ],
    ar: [
      {
        question: "ما هو الأمن السيبراني؟",
        answer: "الأمن السيبراني يحمي الأنظمة والشبكات والبيانات من الهجمات الرقمية، ويضمن السرية والسلامة والتوافر."
      },
      {
        question: "ما هو الاختراق الأخلاقي؟",
        answer: "الاختراق الأخلاقي يتضمن اختبار الأنظمة بشكل مصرح به لتحديد الثغرات وتعزيز الأمان قبل أن يستغلها القراصنة الضارون."
      },
      {
        question: "هل تقدمون اختبار الاختراق؟",
        answer: "نعم، نقدم اختبار اختراق شامل للكشف عن الثغرات ومعالجتها في البنية التحتية الخاصة بك."
      },
      {
        question: "هل يمكنكم المساعدة في الامتثال؟",
        answer: "نساعد المؤسسات على تحقيق المعايير التنظيمية مثل GDPR وHIPAA وPCI-DSS من خلال ممارسات أمنية قوية."
      },
      {
        question: "هل تقدمون استجابة للحوادث؟",
        answer: "بالتأكيد! يقدم فريقنا استجابة سريعة للحوادث والتعافي لتقليل الضرر واستعادة العمليات بسرعة."
      },
      {
        question: "هل تتوفر مراقبة مستمرة؟",
        answer: "نعم، نقدم مراقبة مستمرة واستخبارات التهديدات للحفاظ على أمان أنظمتك على مدار الساعة."
      }
    ],
    he: [
      {
        question: "מה זה סייבר?",
        answer: "סייבר מגן על מערכות, רשתות ונתונים מפני התקפות דיגיטליות, ומבטיח סודיות, שלמות וזמינות."
      },
      {
        question: "מה זה האקינג אתי?",
        answer: "האקינג אתי כולל בדיקות מורשות של מערכות לזיהוי חולשות וחיזוק האבטחה לפני שהאקרים זדוניים ינצלו אותן."
      },
      {
        question: "האם אתם מציעים בדיקות חדירה?",
        answer: "כן, אנו מספקים בדיקות חדירה מקיפות לזיהוי וטיפול בפערי אבטחה בתשתית שלך."
      },
      {
        question: "האם תוכלו לעזור בציות?",
        answer: "אנו מסייעים לארגונים לעמוד בתקנים רגולטוריים כמו GDPR, HIPAA ו-PCI-DSS באמצעות נהלי אבטחה חזקים."
      },
      {
        question: "האם אתם מספקים תגובה לאירועים?",
        answer: "בהחלט! הצוות שלנו מציע תגובה מהירה לאירועים ושיקום כדי למזער נזק ולהחזיר את הפעילות במהירות."
      },
      {
        question: "האם יש ניטור מתמשך?",
        answer: "כן, אנו מציעים ניטור מתמשך ומודיעין איומים כדי לשמור על אבטחת המערכות שלך מסביב לשעון."
      }
    ]
  },
  ctaTitle: {
    en: 'Ready to <span style="color: #fff">Secure</span> Your Business?',
    ar: 'هل أنت مستعد <span style=\"color: #fff\">لتأمين</span> عملك؟',
    he: 'מוכן <span style=\"color: #fff\">לאבטח</span> את העסק שלך?'
  },
  ctaDesc: {
    en: "Partner with us to build resilient defenses, ensure compliance, and protect your digital assets. Let’s secure your future, together.",
    ar: "تعاون معنا لبناء دفاعات قوية، وضمان الامتثال، وحماية أصولك الرقمية. دعنا نؤمن مستقبلك معًا.",
    he: "שתף פעולה איתנו כדי לבנות הגנות עמידות, להבטיח ציות ולהגן על הנכסים הדיגיטליים שלך. בוא נאבטח את העתיד שלך יחד."
  },
  ctaBtn: {
    en: 'Get Protected Today',
    ar: 'احصل على الحماية اليوم',
    he: 'הגן על עצמך היום'
  }
};

export default function CybersecurityPage() {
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

  const faqs = [
    {
      question: "What is Cybersecurity?",
      answer:
        "Cybersecurity protects systems, networks, and data from digital attacks, ensuring confidentiality, integrity, and availability.",
    },
    {
      question: "What is Ethical Hacking?",
      answer:
        "Ethical hacking involves authorized testing of systems to identify vulnerabilities and strengthen security before malicious hackers can exploit them.",
    },
    {
      question: "Do you offer penetration testing?",
      answer:
        "Yes, we provide comprehensive penetration testing to uncover and address security gaps in your infrastructure.",
    },
    {
      question: "Can you help with compliance?",
      answer:
        "We assist organizations in meeting regulatory standards like GDPR, HIPAA, and PCI-DSS through robust security practices.",
    },
    {
      question: "Do you provide incident response?",
      answer:
        "Absolutely! Our team offers rapid incident response and recovery to minimize damage and restore operations quickly.",
    },
    {
      question: "Is ongoing monitoring available?",
      answer:
        "Yes, we offer continuous monitoring and threat intelligence to keep your systems secure around the clock.",
    },
  ];

  const { language, isRTL } = useLanguage();

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-full h-screen md:h-screen grid place-items-center text-center overflow-hidden" style={{ color: theme === 'dark' ? '#fff' : '#222' }}>
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={ethicalHero}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Cybersecurity Hero Background Video"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: cyberTranslations.heroTitle[language] }}></h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: cyberTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Service Includes Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">
          <div className="flex justify-center">
            <img src={e1} alt="Cybersecurity Services" className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 break-words leading-tight" style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: cyberTranslations.serviceTitle[language] }}></h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {cyberTranslations.serviceList[language].map((item, idx) => (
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
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#00bfff' : '#222' }} dangerouslySetInnerHTML={{ __html: cyberTranslations.whoTitle[language] }}></h2>
            <p className={`text-lg mb-6 text-justify ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`} dangerouslySetInnerHTML={{ __html: cyberTranslations.whoDesc[language] }}></p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {cyberTranslations.whoCards[language].map((card, idx) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ` + (theme === 'dark' ? 'bg-[#222]' : 'bg-[#fdfcf9]')}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${e2})` }}>
        <div className="absolute inset-0" style={{ background: theme === 'dark' ? 'rgba(0,191,255,0.7)' : 'rgba(0,191,255,0.7)' }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center" style={{ color: '#fff' }}>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg" dangerouslySetInnerHTML={{ __html: cyberTranslations.benefitsTitle[language] }}></h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {cyberTranslations.benefits[language].map((benefit, index) => (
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#00bfff' }} dangerouslySetInnerHTML={{ __html: cyberTranslations.faqTitle[language] }}></h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {cyberTranslations.faqs[language].map((faq, index) => (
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
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" dangerouslySetInnerHTML={{ __html: cyberTranslations.ctaTitle[language] }}></h2>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{cyberTranslations.ctaDesc[language]}</p>
          <button className={
            `px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ` +
            (theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#fff] text-black hover:bg-[#0099cc]')
          }>
            {cyberTranslations.ctaBtn[language]}
          </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img
              src={e3}
              alt="Cybersecurity CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

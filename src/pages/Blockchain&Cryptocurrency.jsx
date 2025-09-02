import React, { useState } from "react";
import cryptoHero from "../assets/crypto.mp4";
import b1 from "../assets/b1.avif";
import b2 from "../assets/b2.jpeg";
import b3 from "../assets/b3.jpeg";
import { useLanguage } from '../context/LanguageContext';

export default function BlockchainPage() {
  const { language, isRTL } = useLanguage();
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

  const faqs = {
    en: [
      {
        question: "What is Blockchain?",
        answer:
          "Blockchain is a decentralized digital ledger that records transactions securely and transparently across a network of computers.",
      },
      {
        question: "Do you build custom blockchain solutions?",
        answer:
          "Yes, we design and develop custom blockchain platforms, smart contracts, and decentralized applications tailored to your needs.",
      },
      {
        question: "Can blockchain improve business security?",
        answer:
          "Absolutely! Blockchain enhances data integrity, reduces fraud, and provides secure, tamper-proof records for your business.",
      },
      {
        question: "Do you offer crypto wallet and exchange development?",
        answer:
          "Yes, we create secure crypto wallets, exchanges, and payment solutions for seamless digital asset management.",
      },
      {
        question: "Is blockchain suitable for my industry?",
        answer:
          "Blockchain benefits industries like finance, supply chain, healthcare, real estate, and more by improving transparency and efficiency.",
      },
      {
        question: "Do you provide ongoing support?",
        answer:
          "We offer continuous support, upgrades, and maintenance to keep your blockchain solutions secure and up-to-date.",
      },
    ],
    ar: [
      {
        question: "ما هو البلوك تشين؟",
        answer:
          "البلوك تشين هو دفتر أستاذ رقمي يسجل المعاملات بشكل آمن وشفاف عبر شبكة من الحواسيب.",
      },
      {
        question: "هل تبنون حلول بلوك تشين مخصصة؟",
        answer:
          "نعم، نقوم بتصميم وتطوير منصات بلوك تشين وعقود ذكية وتطبيقات لامركزية مخصصة لاحتياجاتك.",
      },
      {
        question: "هل يمكن للبلوك تشين تحسين أمان الأعمال؟",
        answer:
          "بالتأكيد! البلوك تشين يعزز سلامة البيانات ويقلل من الاحتيال ويوفر سجلات آمنة وغير قابلة للتلاعب لأعمالك.",
      },
      {
        question: "هل تقدمون تطوير محافظ ومنصات تداول العملات الرقمية؟",
        answer:
          "نعم، نقوم بإنشاء محافظ عملات رقمية آمنة ومنصات تداول وحلول دفع لإدارة الأصول الرقمية بسهولة.",
      },
      {
        question: "هل البلوك تشين مناسب لصناعتي؟",
        answer:
          "البلوك تشين يفيد الصناعات مثل المالية، وسلاسل التوريد، والرعاية الصحية، والعقارات، والمزيد من خلال تحسين الشفافية والكفاءة.",
      },
      {
        question: "هل تقدمون دعمًا مستمرًا؟",
        answer:
          "نقدم دعمًا مستمرًا وترقيات وصيانة للحفاظ على حلول البلوك تشين الخاصة بك آمنة ومحدثة.",
      },
    ],
    he: [
      {
        question: "מה זה בלוקצ'יין?",
        answer:
          "בלוקצ'יין הוא ספר חשבונות דיגיטלי מבוזר שמקליט עסקאות בצורה מאובטחת ושקופה ברשת מחשבים.",
      },
      {
        question: "האם אתם בונים פתרונות בלוקצ'יין מותאמים אישית?",
        answer:
          "כן, אנו מעצבים ומפתחים פלטפורמות בלוקצ'יין, חוזים חכמים ואפליקציות מבוזרות בהתאמה אישית לצרכים שלך.",
      },
      {
        question: "האם בלוקצ'יין יכול לשפר את אבטחת העסק?",
        answer:
          "בהחלט! בלוקצ'יין משפר את שלמות הנתונים, מפחית הונאות ומספק רישומים מאובטחים ובלתי ניתנים לשינוי לעסק שלך.",
      },
      {
        question: "האם אתם מפתחים ארנקים ומערכות מסחר קריפטו?",
        answer:
          "כן, אנו יוצרים ארנקים דיגיטליים מאובטחים, מערכות מסחר ופתרונות תשלום לניהול נכסים דיגיטליים בצורה חלקה.",
      },
      {
        question: "האם בלוקצ'יין מתאים לתעשייה שלי?",
        answer:
          'בלוקצ\'יין מועיל לתעשיות כמו פיננסים, שרשרת אספקה, בריאות, נדל"ן ועוד על ידי שיפור השקיפות והיעילות.',
      },
      {
        question: "האם אתם מספקים תמיכה שוטפת?",
        answer:
          "אנו מספקים תמיכה רציפה, שדרוגים ותחזוקה כדי לשמור על פתרונות הבלוקצ'יין שלך מאובטחים ומעודכנים.",
      },
    ]
  };

  const sectionText = {
    heroTitle: {
      en: 'Empowering Innovation with <span style="color: #00bfff">Blockchain Technology</span>',
      ar: 'تمكين الابتكار مع <span style="color: #00bfff">تقنية البلوك تشين</span>',
      he: 'מעצימים חדשנות עם <span style="color: #00bfff">טכנולוגיית בלוקצ׳יין</span>'
    },
    heroDesc: {
      en: 'We deliver secure, scalable, and transparent blockchain solutions to help organizations transform operations and unlock new opportunities.',
      ar: 'نقدم حلول بلوك تشين آمنة وقابلة للتوسع وشفافة لمساعدة المؤسسات على تحويل العمليات وفتح فرص جديدة.',
      he: 'אנו מספקים פתרונות בלוקצ׳יין מאובטחים, ניתנים להרחבה ושקופים כדי לסייע לארגונים לשנות תהליכים ולפתוח הזדמנויות חדשות.'
    },
    serviceIncludes: {
      en: 'What Our Blockchain Service Includes',
      ar: 'ما الذي تتضمنه خدمات البلوك تشين لدينا',
      he: 'מה כוללים שירותי הבלוקצ׳יין שלנו'
    },
    serviceList: {
      en: [
        'Custom Blockchain Development',
        'Smart Contracts & DApps',
        'Crypto Wallet & Exchange Solutions',
        'Supply Chain & Asset Tracking',
        'Security & Compliance',
        'Ongoing Support & Maintenance',
      ],
      ar: [
        'تطوير بلوك تشين مخصص',
        'عقود ذكية وتطبيقات لامركزية',
        'حلول محافظ وتداول العملات الرقمية',
        'تتبع الأصول وسلاسل التوريد',
        'الأمان والامتثال',
        'الدعم والصيانة المستمرة',
      ],
      he: [
        'פיתוח בלוקצ׳יין מותאם אישית',
        'חוזים חכמים ואפליקציות מבוזרות',
        'פתרונות ארנק ומסחר קריפטו',
        'מעקב נכסים ושרשרת אספקה',
        'אבטחה וציות',
        'תמיכה ותחזוקה שוטפת',
      ],
    },
    whoFor: {
      en: "Who It's For?",
      ar: 'لمن هذه الخدمات؟',
      he: 'למי זה מיועד?'
    },
    whoForDesc: {
      en: 'Our <span class="font-semibold" style="color: #00bfff">Blockchain solutions</span> empower organizations to innovate, secure transactions, and streamline operations. From finance to healthcare, supply chain to real estate, we help you harness the power of blockchain.',
      ar: 'حلول <span class="font-semibold" style="color: #00bfff">البلوك تشين</span> لدينا تمكن المؤسسات من الابتكار وتأمين المعاملات وتبسيط العمليات. من المالية إلى الرعاية الصحية، وسلاسل التوريد إلى العقارات، نساعدك على الاستفادة من قوة البلوك تشين.',
      he: 'פתרונות <span class="font-semibold" style="color: #00bfff">הבלוקצ׳יין</span> שלנו מעצימים ארגונים לחדש, לאבטח עסקאות ולייעל תהליכים. מפיננסים ועד בריאות, שרשרת אספקה ועד נדל"ן, אנו מסייעים לך למנף את כוח הבלוקצ׳יין.'
    },
    whoForCards: {
      en: [
        { title: 'Finance', desc: 'Secure transactions and digital assets.' },
        { title: 'Healthcare', desc: 'Protect patient data and streamline records.' },
        { title: 'Supply Chain', desc: 'Track assets and improve transparency.' },
        { title: 'Real Estate', desc: 'Simplify property transactions and records.' },
      ],
      ar: [
        { title: 'المالية', desc: 'تأمين المعاملات والأصول الرقمية.' },
        { title: 'الرعاية الصحية', desc: 'حماية بيانات المرضى وتبسيط السجلات.' },
        { title: 'سلاسل التوريد', desc: 'تتبع الأصول وتحسين الشفافية.' },
        { title: 'العقارات', desc: 'تبسيط معاملات وسجلات العقارات.' },
      ],
      he: [
        { title: 'פיננסים', desc: 'אבטחת עסקאות ונכסים דיגיטליים.' },
        { title: 'בריאות', desc: 'הגנה על נתוני מטופלים וייעול רישומים.' },
        { title: 'שרשרת אספקה', desc: 'מעקב נכסים ושיפור השקיפות.' },
        { title: 'נדל"ן', desc: 'פישוט עסקאות ורישומי נדל"ן.' },
      ],
    },
    benefitsTitle: {
      en: 'Benefits of Our Blockchain Services',
      ar: 'فوائد خدمات البلوك تشين لدينا',
      he: 'היתרונות של שירותי הבלוקצ׳יין שלנו'
    },
    benefitsCards: {
      en: [
        "Decentralization & Transparency",
        "Enhanced Security",
        "Fraud Prevention",
        "Efficient Transactions",
        "Cost Reduction",
        "Future-Ready Solutions",
      ],
      ar: [
        "اللامركزية والشفافية",
        "تعزيز الأمان",
        "منع الاحتيال",
        "المعاملات الفعالة",
        "خفض التكاليف",
        "حلول جاهزة للمستقبل",
      ],
      he: [
        "ביזור ושקיפות",
        "אבטחה מוגברת",
        "מניעת הונאות",
        "עסקאות יעילות",
        "הפחתת עלויות",
        "פתרונות מוכנים לעתיד",
      ],
    },
    faqTitle: {
      en: 'Frequently Asked Questions',
      ar: 'الأسئلة الشائعة',
      he: 'שאלות נפוצות'
    },
    ctaTitle: {
      en: 'Ready to <span style="color: #fff">Innovate</span> with Blockchain?',
      ar: 'هل أنت مستعد <span style="color: #fff">للابتكار</span> مع البلوك تشين؟',
      he: 'מוכן <span style="color: #fff">לחדש</span> עם בלוקצ׳יין?'
    },
    ctaDesc: {
      en: 'Partner with us to build secure, scalable, and future-ready blockchain solutions. Let’s transform your business, together.',
      ar: 'تعاون معنا لبناء حلول بلوك تشين آمنة وقابلة للتوسع وجاهزة للمستقبل. دعونا نغير عملك معاً.',
      he: 'שתף פעולה איתנו לבניית פתרונות בלוקצ׳יין מאובטחים, ניתנים להרחבה ומוכנים לעתיד. בואו נשנה את העסק שלך יחד.'
    },
    ctaBtn: {
      en: 'Get Started Today',
      ar: 'ابدأ اليوم',
      he: 'התחל היום'
    }
  };

  return (
    <div className={
      `${theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'}`
    } dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-full h-screen md:h-screen grid place-items-center text-center overflow-hidden" style={{ color: theme === 'dark' ? '#fff' : '#222' }}>
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={cryptoHero}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Blockchain Hero Background Video"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: sectionText.heroTitle[language] }}></h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: sectionText.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Service Includes Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`
      }>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">
          {/* Left Image */}
          <div className="flex justify-center">
            <img src={b1} alt="Blockchain Services" className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full" />
          </div>
          {/* Right Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 break-words leading-tight" style={{ color: '#fff' }}>
              {sectionText.serviceIncludes[language]}
            </h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {sectionText.serviceList[language].map((item, idx) => (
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
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
      }>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          {/* Left Side Text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#00bfff' : '#222' }}>
              {sectionText.whoFor[language]}
            </h2>
            <p className={`text-lg mb-6 text-justify ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`} dangerouslySetInnerHTML={{ __html: sectionText.whoForDesc[language] }}></p>
          </div>
          {/* Right Side Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {sectionText.whoForCards[language].map((card, idx) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ` + (theme === 'dark' ? 'bg-[#222]' : 'bg-[#fdfcf9]')}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${b2})` }}>
        <div className="absolute inset-0" style={{ background: theme === 'dark' ? 'rgba(0,191,255,0.7)' : 'rgba(0,191,255,0.7)' }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center" style={{ color: '#fff' }}>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg">
            {sectionText.benefitsTitle[language]}
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {sectionText.benefitsCards[language].map((benefit, index) => (
              <div key={index} className={`backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition ` + (theme === 'dark' ? 'bg-[#222] text-white' : 'bg-white text-black')}>
                <h3 className="text-xl font-semibold mb-3">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-gray-50'}`
      }>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#00bfff' }}>
            {sectionText.faqTitle[language]}
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {faqs[language].map((faq, index) => (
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
      <section className={
        `py-20 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`
      }>
        <div className="max-w-7xl mx-auto grid  lg:grid-cols-2 gap-10 items-center px-6">
          {/* Left Content */}
          <div className="space-y-6 flex flex-col justify-center h-full">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" dangerouslySetInnerHTML={{ __html: sectionText.ctaTitle[language] }}></h2>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}
          dangerouslySetInnerHTML={{ __html: sectionText.ctaDesc[language] }}></p>
          <button className={
            `px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ` +
            (theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#fff] text-black hover:bg-[#0099cc]')
          }>
            {sectionText.ctaBtn[language]}
          </button>
          </div>
          {/* Right Image */}
          <div className="flex justify-center items-center h-full">
            <img
              src={b3}
              alt="Blockchain CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

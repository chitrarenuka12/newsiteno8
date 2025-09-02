import React, { useState } from "react";
import { useLanguage } from '../context/LanguageContext';

import aihero from "../assets/aihero.mp4";
import a1 from "../assets/a1.jpg"; // your AI/ML service image
import a2 from "../assets/a2.jpeg"; // another AI/ML service 
import a3 from "../assets/a3.jpg";
const faqs = {
  en: [
    {
      question: "What industries can benefit from AI/ML services?",
      answer:
        "AI/ML can benefit almost every industry including healthcare, finance, retail, education, manufacturing, and more by enabling smarter decision-making, automation, and personalization.",
    },
    {
      question: "Do you provide customized AI/ML solutions?",
      answer:
        "Yes! We design and train models specifically tailored to your business goals, ensuring they align with your workflows and industry needs.",
    },
    {
      question: "How secure is the data used in AI/ML projects?",
      answer:
        "We follow strict data privacy and security standards to ensure that your sensitive data remains protected throughout the AI/ML lifecycle.",
    },
    {
      question: "Can AI/ML solutions scale as my business grows?",
      answer:
        "Absolutely. Our AI/ML systems are designed to be scalable, adapting to increasing data, users, and business requirements as you expand.",
    },
    {
      question: "Do you offer  maintenance after deployment?",
      answer:
        "Yes, we provide continuous support, monitoring, and model optimization to ensure your AI/ML solutions perform reliably over time.",
    },
    {
      question: "How long does it take to implement an AI/ML solution?",
      answer:
        "The timeline depends on project complexity, but most AI/ML solutions take between a few weeks to several months, covering data preparation, model training, testing, and deployment.",
    },
  ],
  ar: [
    {
      question: "ما هي الصناعات التي يمكن أن تستفيد من خدمات الذكاء الاصطناعي وتعلم الآلة؟",
      answer:
        "يمكن للذكاء الاصطناعي وتعلم الآلة أن يفيد تقريبًا كل صناعة بما في ذلك الرعاية الصحية، والمالية، والتجزئة، والتعليم، والتصنيع، والمزيد من خلال تمكين اتخاذ قرارات أكثر ذكاءً، والأتمتة، والتخصيص.",
    },
    {
      question: "هل تقدمون حلول ذكاء اصطناعي وتعلم آلي مخصصة؟",
      answer:
        "نعم! نقوم بتصميم وتدريب نماذج مخصصة لأهداف عملك، لضمان توافقها مع سير العمل واحتياجات الصناعة.",
    },
    {
      question: "ما مدى أمان البيانات المستخدمة في مشاريع الذكاء الاصطناعي وتعلم الآلة؟",
      answer:
        "نتبع معايير صارمة للخصوصية والأمان لضمان حماية بياناتك الحساسة طوال دورة حياة الذكاء الاصطناعي وتعلم الآلة.",
    },
    {
      question: "هل يمكن لحلول الذكاء الاصطناعي وتعلم الآلة التوسع مع نمو أعمالي؟",
      answer:
        "بالتأكيد. أنظمتنا مصممة لتكون قابلة للتوسع، وتتكيف مع زيادة البيانات والمستخدمين واحتياجات العمل مع توسعك.",
    },
    {
      question: "هل تقدمون دعمًا وصيانة بعد النشر؟",
      answer:
        "نعم، نقدم دعمًا مستمرًا، ومراقبة، وتحسين النماذج لضمان أداء حلول الذكاء الاصطناعي وتعلم الآلة بشكل موثوق على المدى الطويل.",
    },
    {
      question: "كم من الوقت يستغرق تنفيذ حل ذكاء اصطناعي وتعلم آلي؟",
      answer:
        "يعتمد الوقت على تعقيد المشروع، لكن معظم الحلول تستغرق من بضعة أسابيع إلى عدة أشهر، وتشمل إعداد البيانات، وتدريب النماذج، والاختبار، والنشر.",
    },
  ],
  he: [
    {
      question: "באילו תעשיות ניתן להפיק תועלת משירותי AI/ML?",
      answer:
        "AI/ML יכולים להועיל כמעט לכל תעשייה כולל בריאות, פיננסים, קמעונאות, חינוך, ייצור ועוד, על ידי קבלת החלטות חכמות יותר, אוטומציה והתאמה אישית.",
    },
    {
      question: "האם אתם מספקים פתרונות AI/ML מותאמים אישית?",
      answer:
        "כן! אנו מעצבים ומאמנים מודלים המותאמים במיוחד למטרות העסק שלך, ומבטיחים התאמה לזרימות העבודה ולצרכי התעשייה.",
    },
    {
      question: "כמה מאובטחים הנתונים המשמשים בפרויקטי AI/ML?",
      answer:
        "אנו פועלים לפי תקני פרטיות ואבטחת מידע מחמירים כדי להבטיח שהנתונים הרגישים שלך מוגנים לאורך כל מחזור החיים של AI/ML.",
    },
    {
      question: "האם פתרונות AI/ML יכולים להתרחב עם צמיחת העסק שלי?",
      answer:
        "בהחלט. המערכות שלנו נבנו להיות גמישות, ולהתאים לגידול בנתונים, משתמשים ודרישות עסקיות ככל שתתרחב.",
    },
    {
      question: "האם אתם מציעים תמיכה ותחזוקה לאחר ההטמעה?",
      answer:
        "כן, אנו מספקים תמיכה רציפה, ניטור ואופטימיזציה של מודלים כדי להבטיח ביצועים אמינים לאורך זמן.",
    },
    {
      question: "כמה זמן לוקח ליישם פתרון AI/ML?",
      answer:
        "משך הזמן תלוי במורכבות הפרויקט, אך רוב הפתרונות נמשכים בין מספר שבועות לכמה חודשים, כולל הכנת נתונים, אימון מודלים, בדיקות והטמעה.",
    },
  ]
};

export default function AIServicePage() {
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

  // Translation objects for all sections
  const sectionText = {
    heroTitle: {
      en: 'Empowering the Future with <span style="color: #00bfff">AI/ML</span>',
      ar: 'تمكين المستقبل مع <span style="color: #00bfff">الذكاء الاصطناعي وتعلم الآلة</span>',
      he: 'מעצימים את העתיד עם <span style="color: #00bfff">בינה מלאכותית ולמידת מכונה</span>'
    },
    heroDesc: {
      en: 'Unlock the power of artificial intelligence and machine learning to drive smarter decisions, automate processes, and build innovative solutions that transform industries.',
      ar: 'اكتشف قوة الذكاء الاصطناعي وتعلم الآلة لاتخاذ قرارات أكثر ذكاءً، وأتمتة العمليات، وبناء حلول مبتكرة تغير الصناعات.',
      he: 'גלה את כוח הבינה המלאכותית ולמידת המכונה לקבלת החלטות חכמות יותר, אוטומציה ובניית פתרונות חדשניים המשנים תעשיות.'
    },
    serviceIncludes: {
      en: 'What Our AI/ML Service Includes',
      ar: 'ما الذي تتضمنه خدمات الذكاء الاصطناعي وتعلم الآلة لدينا',
      he: 'מה כוללים שירותי הבינה המלאכותית ולמידת המכונה שלנו'
    },
    serviceList: {
      en: [
        'Predictive Analytics & Forecasting',
        'Natural Language Processing (NLP)',
        'Computer Vision Solutions',
        'AI-Powered Chatbots & Virtual Assistants',
        'Model Training & Optimization',
      ],
      ar: [
        'تحليلات وتوقعات تنبؤية',
        'معالجة اللغة الطبيعية (NLP)',
        'حلول الرؤية الحاسوبية',
        'روبوتات الدردشة الذكية والمساعدين الافتراضيين',
        'تدريب وتحسين النماذج',
      ],
      he: [
        'אנליטיקה וחיזוי',
        'עיבוד שפה טבעית (NLP)',
        'פתרונות ראייה ממוחשבת',
        'צ׳אטבוטים ומסייעים וירטואליים מבוססי AI',
        'אימון ואופטימיזציה של מודלים',
      ],
    },
    whoFor: {
      en: 'Who It’s For?',
      ar: 'لمن هذه الخدمات؟',
      he: 'למי זה מיועד?'
    },
    whoForDesc: {
      en: 'Our <span class="font-semibold" style="color: #00bfff">AI/ML services</span> are designed for organizations of all sizes—from fast-moving startups to large-scale enterprises—who want to harness the power of data. Whether it’s automating routine operations, generating deeper business insights, or building intelligent products, we help transform complex challenges into scalable solutions. With a focus on innovation, efficiency, and measurable outcomes, we empower industries to move faster, make smarter decisions, and stay ahead in an increasingly competitive world.',
      ar: 'خدمات <span class="font-semibold" style="color: #00bfff">الذكاء الاصطناعي وتعلم الآلة</span> لدينا مصممة للمنظمات من جميع الأحجام، من الشركات الناشئة إلى المؤسسات الكبرى، التي ترغب في الاستفادة من قوة البيانات. سواء كان ذلك لأتمتة العمليات الروتينية، أو توليد رؤى أعمال أعمق، أو بناء منتجات ذكية، نحن نساعد في تحويل التحديات المعقدة إلى حلول قابلة للتوسع. مع التركيز على الابتكار والكفاءة والنتائج القابلة للقياس، نمكن الصناعات من التحرك بسرعة واتخاذ قرارات أكثر ذكاءً والبقاء في الصدارة.',
      he: 'שירותי <span class="font-semibold" style="color: #00bfff">הבינה המלאכותית ולמידת המכונה</span> שלנו מיועדים לארגונים בכל הגדלים – מסטארטאפים ועד ארגונים גדולים – שרוצים למנף את כוח הנתונים. בין אם מדובר באוטומציה של תהליכים שגרתיים, הפקת תובנות עסקיות עמוקות או בניית מוצרים חכמים, אנו מסייעים להפוך אתגרים מורכבים לפתרונות ניתנים להרחבה. עם דגש על חדשנות, יעילות ותוצאות מדידות, אנו מעצימים תעשיות לנוע מהר יותר, לקבל החלטות חכמות ולהישאר מובילים בעולם תחרותי.'
    },
    whoForCards: {
      en: [
        { title: 'Startups', desc: 'Kickstart innovation with AI-powered solutions tailored to small teams.' },
        { title: 'Enterprises', desc: 'Scale processes and decision-making with advanced ML models.' },
        { title: 'Educators', desc: 'Enhance learning experiences with AI-driven personalization.' },
        { title: 'Healthcare', desc: 'Improve diagnostics and patient care with data intelligence.' },
      ],
      ar: [
        { title: 'الشركات الناشئة', desc: 'ابدأ الابتكار بحلول ذكاء اصطناعي مصممة للفرق الصغيرة.' },
        { title: 'المؤسسات الكبرى', desc: 'وسع العمليات واتخاذ القرار بنماذج تعلم آلي متقدمة.' },
        { title: 'المعلمون', desc: 'عزز تجارب التعلم بتخصيص مدعوم بالذكاء الاصطناعي.' },
        { title: 'الرعاية الصحية', desc: 'حسن التشخيص ورعاية المرضى بذكاء البيانات.' },
      ],
      he: [
        { title: 'סטארטאפים', desc: 'התחל חדשנות עם פתרונות AI מותאמים לצוותים קטנים.' },
        { title: 'ארגונים גדולים', desc: 'הרחב תהליכים וקבלת החלטות עם מודלים מתקדמים של ML.' },
        { title: 'מחנכים', desc: 'שפר חוויות למידה עם התאמה אישית מבוססת AI.' },
        { title: 'בריאות', desc: 'שפר אבחון וטיפול בחולים עם אינטליגנציה נתונית.' },
      ],
    },
    benefitsTitle: {
      en: 'Benefits of Choosing Our AI/ML Services',
      ar: 'فوائد اختيار خدمات الذكاء الاصطناعي وتعلم الآلة لدينا',
      he: 'היתרונות בבחירת שירותי הבינה המלאכותית ולמידת המכונה שלנו'
    },
    benefitsCards: {
      en: [
        { title: 'Smarter Decisions', desc: 'Leverage data-driven intelligence to make faster, more reliable, and impactful business choices.' },
        { title: 'Cost Efficiency', desc: 'Automate repetitive tasks to reduce operational costs and maximize resource utilization.' },
        { title: 'Personalized Solutions', desc: 'Deliver customized AI/ML models tailored to your business goals and industry needs.' },
        { title: 'Scalable Systems', desc: 'Build AI-powered platforms that grow seamlessly with your organization’s evolving demands.' },
        { title: 'Competitive Edge', desc: 'Stay ahead in the market by adopting cutting-edge AI innovations before your competitors.' },
        { title: 'Future-Ready', desc: 'Future-proof your business by integrating AI/ML technologies that adapt with market changes.' },
      ],
      ar: [
        { title: 'قرارات أكثر ذكاءً', desc: 'استفد من الذكاء المستند إلى البيانات لاتخاذ قرارات أسرع وأكثر موثوقية وتأثيراً.' },
        { title: 'كفاءة التكلفة', desc: 'أتمتة المهام المتكررة لتقليل التكاليف التشغيلية وزيادة الاستفادة من الموارد.' },
        { title: 'حلول مخصصة', desc: 'تقديم نماذج ذكاء اصطناعي وتعلم آلي مخصصة لأهداف عملك واحتياجات الصناعة.' },
        { title: 'أنظمة قابلة للتوسع', desc: 'بناء منصات مدعومة بالذكاء الاصطناعي تنمو بسلاسة مع تطور متطلبات مؤسستك.' },
        { title: 'ميزة تنافسية', desc: 'ابق في الصدارة من خلال تبني ابتكارات الذكاء الاصطناعي قبل منافسيك.' },
        { title: 'جاهزية للمستقبل', desc: 'اجعل عملك مستعداً للمستقبل من خلال دمج تقنيات الذكاء الاصطناعي وتعلم الآلة التي تتكيف مع تغيرات السوق.' },
      ],
      he: [
        { title: 'החלטות חכמות יותר', desc: 'נצל אינטליגנציה מבוססת נתונים לקבלת החלטות מהירות, אמינות ובעלות השפעה.' },
        { title: 'יעילות בעלויות', desc: 'אוטומציה של משימות חוזרות להפחתת עלויות תפעול ומקסום ניצול משאבים.' },
        { title: 'פתרונות מותאמים אישית', desc: 'ספק מודלים מותאמים אישית של AI/ML למטרות העסק שלך ולצרכי התעשייה.' },
        { title: 'מערכות ניתנות להרחבה', desc: 'בנה פלטפורמות מבוססות AI שצומחות עם דרישות הארגון שלך.' },
        { title: 'יתרון תחרותי', desc: 'הישאר מוביל בשוק על ידי אימוץ חידושי AI מתקדמים לפני המתחרים.' },
        { title: 'מוכנות לעתיד', desc: 'הכן את העסק שלך לעתיד על ידי שילוב טכנולוגיות AI/ML המותאמות לשינויים בשוק.' },
      ],
    },
    faqTitle: {
      en: 'Frequently Asked Questions',
      ar: 'الأسئلة الشائعة',
      he: 'שאלות נפוצות'
    },
    ctaTitle: {
      en: 'Ready to <span style="color: #fff">Transform</span> Your Business with AI/ML?',
      ar: 'هل أنت مستعد <span style="color: #fff">لتحويل</span> عملك بالذكاء الاصطناعي وتعلم الآلة؟',
      he: 'מוכן <span style="color: #fff">להפוך</span> את העסק שלך עם בינה מלאכותית ולמידת מכונה?'
    },
    ctaDesc: {
      en: 'Partner with us to unlock innovative AI/ML solutions that empower smarter decisions, automate workflows, and accelerate growth. Let’s build the future, together.',
      ar: 'تعاون معنا لفتح حلول ذكاء اصطناعي وتعلم آلي مبتكرة تمكن قرارات أكثر ذكاءً، وأتمتة سير العمل، وتسريع النمو. دعونا نبني المستقبل معاً.',
      he: 'שתף פעולה איתנו כדי לפתוח פתרונות AI/ML חדשניים שמעצימים החלטות חכמות, אוטומציה של תהליכים והאצת צמיחה. בואו נבנה את העתיד יחד.'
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
      <section className="relative w-full h-screen md:h-screen grid place-items-center text-center overflow-hidden" style={{ color: theme === 'dark' ? '#fff' : '#fff' }}>
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={aihero}
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        {/* Content */}
        <div className="relative z-10 px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-snug" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: sectionText.heroTitle[language] }}></h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: sectionText.heroDesc[language] }}></p>
        </div>
      </section>

      {/* Service Includes Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`
      }>
        <div className="max-w-6xl mx-auto grid  md:grid-cols-2 gap-10 items-center px-6">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src={a1}
              alt="AI/ML Services"
              className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full"
            />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl  px-4 py-2 rounded-lg font-bold mb-8 md:whitespace-nowrap" style={{ color: '#fff' }}>
              {sectionText.serviceIncludes[language]}
            </h2>
            <ul className="space-y-4 text-base sm:text-lg">
              {sectionText.serviceList[language].map((item, idx) => {
                return (
                  <li className="flex items-center" key={item}>
                    <span className={"w-3 h-3 rounded-full mr-3 " + (theme === 'dark' ? 'bg-white' : 'bg-black')}></span>
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Who For Section */}
      <section className="py-16 bg-white text-black">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center" style={{ color: '#00bfff' }}>
            {sectionText.whoFor[language]}
          </h2>
          <p className="text-base sm:text-lg max-w-3xl mx-auto mb-12 text-center" dangerouslySetInnerHTML={{ __html: sectionText.whoForDesc[language] }}></p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectionText.whoForCards[language].map((card) => (
              <div key={card.title} className="bg-gray-100 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className="text-sm text-gray-700">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-white'}`
      }>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center" style={{ color: '#00bfff' }}>
            {sectionText.benefitsTitle[language]}
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectionText.benefitsCards[language].map((card) => (
              <div key={card.title} className="bg-gray-100 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{card.title}</h3>
                <p className="text-sm text-gray-700">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white text-black">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center" style={{ color: '#00bfff' }}>
            {sectionText.faqTitle[language]}
          </h2>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs[language].map((faq, idx) => (
              <div key={idx} className="border-b py-4">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex justify-between items-center w-full text-left text-lg font-semibold"
                >
                  <span>{faq.question}</span>
                  <span className="text-xl">{openIndex === idx ? '-' : '+'}</span>
                </button>
                {openIndex === idx && (
                  <div className="mt-2 text-gray-700" dangerouslySetInnerHTML={{ __html: faq.answer }}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#00bfff]' : 'bg-[#222]'}`
      }>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: sectionText.ctaTitle[language] }}></h2>
          <p className="text-base sm:text-lg mb-8" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: sectionText.ctaDesc[language] }}></p>
          <a
            href="#"
            className="inline-block px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300"
            style={{
              backgroundColor: theme === 'dark' ? '#fff' : '#00bfff',
              color: theme === 'dark' ? '#00bfff' : '#fff',
              boxShadow: theme === 'dark' ? '0 4px 8px rgba(0, 0, 0, 0.2)' : 'none',
            }}
          >
            {sectionText.ctaBtn[language]}
          </a>
        </div>
      </section>
    </div>
  );
}
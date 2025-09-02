
import React from "react";
import { useLanguage } from '../context/LanguageContext';
import aboutHero from "../assets/abouthero.mp4";
import missionImg from "../assets/mission.avif";
import e1 from "../assets/e1.avif";
import e2 from "../assets/e2.jpeg";
import e3 from "../assets/e3.jpg";
import e4 from "../assets/e4.jpg";
import e5 from "../assets/e5.jpg";
import e6 from "../assets/e6.jpg";
// ...existing code...
// Translation objects for all sections
const communityProgramsTranslations = {
  en: [
    {
      title: "Free Learning Access",
      description:
        "We've provided over 10,000 free course enrollments to students from underprivileged communities, helping bridge the digital education gap.",
      stat: "10,000+ Students Empowered",
    },
    {
      title: "Environmental Awareness",
      description:
        "Our platform promotes eco-friendly practices by using digital-first content delivery, reducing paper usage and carbon footprint by 35%.",
      stat: "35% Carbon Reduction",
    },
    {
      title: "Scholarship & Grants",
      description:
        "We offer scholarships and micro-grants to support talented learners, enabling them to access premium courses and skill-building programs.",
      stat: "$200K+ in Scholarships",
    },
    {
      title: "Diversity & Inclusion",
      description:
        "Our students come from over 40 countries and diverse backgrounds. We are committed to creating an inclusive learning environment for all.",
      stat: "40+ Countries Represented",
    },
    {
      title: "Volunteer Mentorship",
      description:
        "Our educators and alumni have volunteered over 5,000 hours mentoring students, guiding them through career and project challenges.",
      stat: "5,000+ Volunteer Hours",
    },
    {
      title: "Tech for Social Good",
      description:
        "We develop tools and projects that leverage technology to enhance learning accessibility and provide educational resources to underserved communities.",
      stat: "5+ Digital Initiatives",
    },
  ],
  ar: [
    {
      title: "الوصول المجاني للتعلم",
      description:
        "قدمنا أكثر من 10,000 تسجيل مجاني للدورات للطلاب من المجتمعات المحرومة، للمساعدة في سد فجوة التعليم الرقمي.",
      stat: "10,000+ طالب تم تمكينهم",
    },
    {
      title: "التوعية البيئية",
      description:
        "تعزز منصتنا الممارسات الصديقة للبيئة من خلال تقديم المحتوى الرقمي أولاً، مما يقلل استخدام الورق والبصمة الكربونية بنسبة 35%.",
      stat: "35% تقليل الكربون",
    },
    {
      title: "المنح الدراسية والدعم",
      description:
        "نقدم منحًا دراسية ودعمًا ماليًا صغيرًا لدعم المتعلمين الموهوبين، لتمكينهم من الوصول إلى الدورات المميزة وبرامج بناء المهارات.",
      stat: "$200K+ في المنح الدراسية",
    },
    {
      title: "التنوع والشمول",
      description:
        "يأتي طلابنا من أكثر من 40 دولة وخلفيات متنوعة. نحن ملتزمون بخلق بيئة تعليمية شاملة للجميع.",
      stat: "40+ دولة ممثلة",
    },
    {
      title: "الإرشاد التطوعي",
      description:
        "تطوع معلمونا وخريجونا بأكثر من 5,000 ساعة في إرشاد الطلاب، ومساعدتهم في التحديات المهنية والمشاريع.",
      stat: "5,000+ ساعة تطوعية",
    },
    {
      title: "التقنية للخير الاجتماعي",
      description:
        "نطور أدوات ومشاريع تستخدم التقنية لتعزيز إمكانية الوصول للتعلم وتوفير الموارد التعليمية للمجتمعات المحرومة.",
      stat: "5+ مبادرات رقمية",
    },
  ],
  he: [
    {
      title: "גישה חינמית ללמידה",
      description:
        "סיפקנו מעל 10,000 הרשמות חינם לקורסים לתלמידים מקהילות מוחלשות, לסייע בצמצום הפער הדיגיטלי.",
      stat: "10,000+ תלמידים הועצמו",
    },
    {
      title: "מודעות סביבתית",
      description:
        "הפלטפורמה שלנו מקדמת פרקטיקות ידידותיות לסביבה באמצעות תוכן דיגיטלי, ומפחיתה שימוש בנייר וטביעת פחמן ב-35%.",
      stat: "35% הפחתת פחמן",
    },
    {
      title: "מלגות ומענקים",
      description:
        "אנו מציעים מלגות ומענקים קטנים לתמיכה בלומדים מוכשרים, ומאפשרים להם גישה לקורסים יוקרתיים ותוכניות פיתוח מיומנויות.",
      stat: "$200K+ במלגות",
    },
    {
      title: "גיוון והכלה",
      description:
        "התלמידים שלנו מגיעים מ-40+ מדינות ורקעים מגוונים. אנו מחויבים ליצירת סביבה לימודית מכלילה לכולם.",
      stat: "40+ מדינות מיוצגות",
    },
    {
      title: "חונכות התנדבותית",
      description:
        "המחנכים והבוגרים שלנו תרמו מעל 5,000 שעות בהתנדבות להדרכת תלמידים, וסיוע באתגרים מקצועיים ופרויקטים.",
      stat: "5,000+ שעות התנדבות",
    },
    {
      title: "טכנולוגיה לטובת החברה",
      description:
        "אנו מפתחים כלים ופרויקטים שמנצלים טכנולוגיה להנגשת הלמידה ומתן משאבים חינוכיים לקהילות מוחלשות.",
      stat: "5+ יוזמות דיגיטליות",
    },
  ],
};

export default function AboutPage() {
  // Section translations (fix for ReferenceError)
  const sectionText = {
    heroTitle: {
      en: 'Empowering <span style="color: #00BFFF">Minds</span>, Transforming Futures',
      ar: 'تمكين <span style="color: #00BFFF">العقول</span>، تحويل المستقبل',
      he: 'מעצימים <span style="color: #00BFFF">מוחות</span>, משנים עתיד'
    },
    heroDesc: {
      en: 'At our core, we are passionate about providing world-class education to learners everywhere. Our mission is to bridge the gap between knowledge and opportunity, creating a platform where curiosity meets achievement and innovation drives success.',
      ar: 'في جوهرنا، نحن شغوفون بتقديم تعليم عالمي المستوى للمتعلمين في كل مكان. مهمتنا هي سد الفجوة بين المعرفة والفرص، وخلق منصة حيث يلتقي الفضول بالإنجاز والابتكار يقود النجاح.',
      he: 'בלבנו, אנו נלהבים לספק חינוך ברמה עולמית ללומדים בכל מקום. המשימה שלנו היא לגשר על הפער בין ידע להזדמנות, ליצור פלטפורמה שבה סקרנות פוגשת הישג וחדשנות מובילה להצלחה.'
    },
    journeyTitle: {
      en: 'Our Journey Through the Years',
      ar: 'رحلتنا عبر السنوات',
      he: 'המסע שלנו לאורך השנים'
    },
    visionMissionValues: {
      en: 'Our Vision, Mission & Values',
      ar: 'رؤيتنا، رسالتنا وقيمنا',
      he: 'החזון, המשימה והערכים שלנו'
    },
    vision: {
      en: 'Our Vision',
      ar: 'رؤيتنا',
      he: 'החזון שלנו'
    },
    mission: {
      en: 'Our Mission',
      ar: 'رسالتنا',
      he: 'המשימה שלנו'
    },
    values: {
      en: 'Our Values',
      ar: 'قيمنا',
      he: 'הערכים שלנו'
    },
    awardsTitle: {
      en: 'Awards & Certificates',
      ar: 'الجوائز والشهادات',
      he: 'פרסים ותעודות',
    },
    instructorsTitle: {
      en: 'Our Instructors',
      ar: 'مدرسونا',
      he: 'המרצים שלנו',
    },
    communityImpact: {
      en: 'Community Impact & <span style="color: #00bfff">Social Responsibility</span>',
      ar: 'تأثير المجتمع و <span style="color: #00bfff">المسؤولية الاجتماعية</span>',
      he: 'השפעה קהילתית & <span style="color: #00bfff">אחריות חברתית</span>',
    }
  };

  // Timeline translations
  const timelineTranslations = {
    en: [
      { year: '2018', title: 'Company Founded', desc: 'Started with a team of 5 passionate individuals and a vision to revolutionize financial services.' },
      { year: '2019', title: 'First 100 Clients', desc: 'Reached our first milestone of serving 100 satisfied clients with personalized financial solutions.' },
      { year: '2020', title: 'Digital Transformation', desc: 'Launched our comprehensive digital platform, making financial services more accessible than ever.' },
      { year: '2021', title: 'Series A Funding', desc: 'Secured $10M in Series A funding to expand our services and reach more clients globally.' },
      { year: '2022', title: 'International Expansion', desc: 'Expanded operations to 5 countries, serving over 10,000 clients worldwide.' },
      { year: '2023', title: 'AI Integration', desc: 'Integrated advanced AI technology to provide smarter, more personalized financial insights.' },
      { year: '2024', title: '50,000+ Clients', desc: 'Reached the milestone of serving over 50,000 clients with our innovative financial solutions.' },
    ],
    ar: [
      { year: '2018', title: 'تأسيس الشركة', desc: 'بدأنا بفريق مكون من 5 أفراد متحمسين ورؤية تهدف إلى تغيير الخدمات المالية.' },
      { year: '2019', title: 'أول 100 عميل', desc: 'حققنا أول إنجاز لنا بخدمة 100 عميل راضٍ بحلول مالية مخصصة.' },
      { year: '2020', title: 'التحول الرقمي', desc: 'أطلقنا منصتنا الرقمية الشاملة، مما جعل الخدمات المالية أكثر سهولة من أي وقت مضى.' },
      { year: '2021', title: 'تمويل السلسلة A', desc: 'حصلنا على تمويل بقيمة 10 ملايين دولار لتوسيع خدماتنا والوصول إلى المزيد من العملاء عالمياً.' },
      { year: '2022', title: 'التوسع الدولي', desc: 'وسعنا عملياتنا إلى 5 دول، نخدم أكثر من 10,000 عميل حول العالم.' },
      { year: '2023', title: 'دمج الذكاء الاصطناعي', desc: 'دمجنا تقنيات الذكاء الاصطناعي المتقدمة لتقديم رؤى مالية أكثر ذكاءً وشخصية.' },
      { year: '2024', title: '50,000+ عميل', desc: 'وصلنا إلى خدمة أكثر من 50,000 عميل بحلولنا المالية المبتكرة.' },
    ],
    he: [
      { year: '2018', title: 'הקמת החברה', desc: 'התחלנו עם צוות של 5 אנשים נלהבים וחזון לשנות את שירותי הפיננסים.' },
      { year: '2019', title: '100 לקוחות ראשונים', desc: 'הגענו לאבן הדרך הראשונה שלנו עם 100 לקוחות מרוצים ופתרונות פיננסיים מותאמים אישית.' },
      { year: '2020', title: 'טרנספורמציה דיגיטלית', desc: 'השקנו פלטפורמה דיגיטלית מקיפה, והפכנו את השירותים הפיננסיים לנגישים מתמיד.' },
      { year: '2021', title: 'גיוס סדרה A', desc: 'גייסנו 10 מיליון דולר להרחבת השירותים והגעה ללקוחות נוספים ברחבי העולם.' },
      { year: '2022', title: 'התרחבות בינלאומית', desc: 'הרחבנו פעילות ל-5 מדינות, משרתים מעל 10,000 לקוחות ברחבי העולם.' },
      { year: '2023', title: 'שילוב בינה מלאכותית', desc: 'שילבנו טכנולוגיות AI מתקדמות למתן תובנות פיננסיות חכמות ומותאמות אישית.' },
      { year: '2024', title: '50,000+ לקוחות', desc: 'הגענו ל-50,000+ לקוחות עם פתרונות פיננסיים חדשניים.' },
    ],
  };

  // Vision, Mission, Values translations
  const visionList = {
    en: [
      'To create a world where quality education is accessible to everyone.',
      'Empowering learners to achieve their personal and professional goals.'
    ],
    ar: [
      'خلق عالم يكون فيه التعليم الجيد متاحاً للجميع.',
      'تمكين المتعلمين لتحقيق أهدافهم الشخصية والمهنية.'
    ],
    he: [
      'ליצור עולם שבו חינוך איכותי נגיש לכולם.',
      'להעצים לומדים להשגת מטרות אישיות ומקצועיות.'
    ],
  };
  const missionList = {
    en: [
      'To provide innovative, engaging, and practical learning experiences.',
      'Bridge knowledge and opportunity for students globally.'
    ],
    ar: [
      'تقديم تجارب تعليمية مبتكرة وجذابة وعملية.',
      'سد الفجوة بين المعرفة والفرص للطلاب عالمياً.'
    ],
    he: [
      'להעניק חוויות למידה חדשניות, מרתקות ומעשיות.',
      'לגשר בין ידע להזדמנות עבור תלמידים ברחבי העולם.'
    ],
  };
  const valuesList = {
    en: [
      'Integrity, innovation, and inclusivity in all we do.',
      'Commitment to lifelong learning and student success.'
    ],
    ar: [
      'النزاهة والابتكار والشمولية في كل ما نقوم به.',
      'الالتزام بالتعلم مدى الحياة ونجاح الطلاب.'
    ],
    he: [
      'יושרה, חדשנות והכלה בכל מעשינו.',
      'מחויבות ללמידה מתמשכת ולהצלחת התלמידים.'
    ],
  };

  // Awards translations
  const awardsList = {
    en: [
      'Best Financial Education Platform 2022 - Global EdTech Awards',
      'Innovation in Online Learning 2023 - FinTech Excellence',
      'Top 100 Fastest Growing Companies 2024 - Business Insights',
      'Certified by International Financial Education Association',
    ],
    ar: [
      'أفضل منصة تعليم مالي 2022 - جوائز EdTech العالمية',
      'الابتكار في التعلم عبر الإنترنت 2023 - تميز FinTech',
      'أفضل 100 شركة نمو سريع 2024 - رؤى الأعمال',
      'معتمد من الجمعية الدولية للتعليم المالي',
    ],
    he: [
      'הפלטפורמה הפיננסית הטובה ביותר 2022 - פרסי EdTech גלובליים',
      'חדשנות בלמידה מקוונת 2023 - מצוינות FinTech',
      '100 החברות הצומחות ביותר 2024 - תובנות עסקיות',
      'מאושר על ידי האיגוד הבינלאומי לחינוך פיננסי',
    ],
  };

  // Instructors translations
  const instructorsList = {
    en: [
      { name: 'Priya Sharma', desc: 'Expert in Financial Planning & Analysis with 10+ years of experience helping students master budgeting and forecasting.' },
      { name: 'Rahul Verma', desc: 'Certified Public Accountant and Bookkeeping specialist, passionate about simplifying accounting for all learners.' },
      { name: 'Anita Desai', desc: 'Investment Advisory professional, guiding students in building strong investment portfolios and financial independence.' },
      { name: 'Suresh Kumar', desc: 'Audit & Compliance expert, ensuring students understand the importance of regulatory standards and ethical practices.' },
      { name: 'Meera Joshi', desc: 'Budget Management coach, helping learners develop practical skills for personal and business financial success.' },
      { name: 'Vikram Singh', desc: 'Tax Preparation & Filing specialist, making complex tax concepts easy and accessible for all students.' },
    ],
    ar: [
      { name: 'برية شارما', desc: 'خبيرة في التخطيط والتحليل المالي مع أكثر من 10 سنوات من الخبرة في مساعدة الطلاب على إتقان الميزانية والتنبؤ.' },
      { name: 'راهول فيرما', desc: 'محاسب قانوني معتمد ومتخصص في مسك الدفاتر، شغوف بتبسيط المحاسبة لجميع المتعلمين.' },
      { name: 'أنيتا ديزاي', desc: 'متخصصة في الاستشارات الاستثمارية، ترشد الطلاب لبناء محافظ استثمارية قوية واستقلال مالي.' },
      { name: 'سوريش كومار', desc: 'خبير في التدقيق والامتثال، يضمن فهم الطلاب لأهمية المعايير التنظيمية والممارسات الأخلاقية.' },
      { name: 'ميرا جوشي', desc: 'مدربة إدارة الميزانية، تساعد المتعلمين على تطوير مهارات عملية للنجاح المالي الشخصي والمهني.' },
      { name: 'فيكرام سينغ', desc: 'متخصص في إعداد وتقديم الضرائب، يجعل مفاهيم الضرائب المعقدة سهلة وميسرة لجميع الطلاب.' },
    ],
    he: [
  { name: 'פריה שארמה', desc: 'מומחית בתכנון וניתוח פיננסי עם ניסיון של מעל 10 שנים בהדרכת תלמידים בניהול תקציב וחיזוי.' },
  { name: 'רהול ורמה', desc: 'רואה חשבון מוסמך ומומחה לניהול ספרים, נלהב לפשט חשבונאות לכל הלומדים.' },
  { name: 'אניטה דסאי', desc: 'יועצת השקעות, מדריכה תלמידים בבניית תיקי השקעות חזקים ועצמאות פיננסית.' },
  { name: 'סורש קומאר', desc: 'מומחה לביקורת וציות, מבטיח שהתלמידים יבינו את חשיבות התקנים הרגולטוריים והפרקטיקות האתיות.' },
  { name: "מירה ג'ושי", desc: 'מאמנת ניהול תקציב, מסייעת ללומדים לפתח מיומנויות מעשיות להצלחה פיננסית אישית ועסקית.' },
  { name: 'ויקראם סינג', desc: 'מומחה בהכנת והגשת מס, הופך מושגים מסובכים לקלים ונגישים לכל התלמידים.' },
    ],
  };
  // Theme state synced with Header
  const [theme, setTheme] = React.useState('light');
  const { language, isRTL } = useLanguage();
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
  // ...existing code...
  return (
    <div
      className={
        `${theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'}`
      }
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={aboutHero}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1
            className="text-4xl md:text-6xl font-bold"
            style={{ color: theme === 'dark' ? '#fff' : '#fff' }}
            dangerouslySetInnerHTML={{ __html: sectionText.heroTitle[language] }}
          />
          <p className={`mt-4 max-w-3xl text-lg md:text-xl ${theme === 'dark' ? 'text-white' : 'text-white'}`}>{sectionText.heroDesc[language]}</p>
        </div>
      </section>

    {/* Our Instructors Section */}
    
    {/* CTA Section */}
    
      {/* Vision, Mission, Values Cards Section */}
      

      {/* Vision & Mission Section */}
     
    {/* Our Growth Through Years Timeline Section */}
    <section className={
      `w-full py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
    }>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-14" style={{ color: '#00BFFF' }}>
          {sectionText.journeyTitle[language]}
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 w-1 bg-[#00BFFF] h-full transform -translate-x-1/2"></div>
          <div className="flex flex-col gap-16">
            {timelineTranslations[language].map((item, idx) => (
              <div key={item.year} className="relative flex items-center min-h-[180px]">
                {idx % 2 === 0 ? (
                  <>
                    <div className="w-1/2 flex justify-end pr-8">
                      <div className={`rounded-lg shadow-lg p-8 w-full max-w-md ml-auto ${theme === 'dark' ? 'bg-[#222]' : 'bg-white'}`}> 
                        <div className="font-bold mb-2" style={{ color: '#00BFFF' }}>{item.year}</div>
                        <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                        <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{item.desc}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                      <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">{item.year}</span>
                    </div>
                    <div className="w-1/2"></div>
                  </>
                ) : (
                  <>
                    <div className="w-1/2"></div>
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                      <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">{item.year}</span>
                    </div>
                    <div className="w-1/2 flex justify-start pl-8">
                      <div className={`rounded-lg shadow-lg p-8 w-full max-w-md mr-auto ${theme === 'dark' ? 'bg-[#222]' : 'bg-white'}`}> 
                        <div className="font-bold mb-2" style={{ color: '#00BFFF' }}>{item.year}</div>
                        <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                        <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{item.desc}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>


    <section className={
      `w-full py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00BFFF]'}`
    }>
        <div className="max-w-7xl  text-justify mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-10" style={{ color: '#FFF' }}>Our Vision, Mission & Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision Card */}
            <div className={
              `rounded-2xl shadow-lg p-8 flex text-justify flex-col items-center ` +
              (theme === 'dark' ? 'bg-[#181818]' : 'bg-gray-50')
            }>
              <div className="bg-[#00BFFF] rounded-full p-4 mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#00BFFF' }}>Our Vision</h3>
              <ul className={`text-left list-disc  text-justify pl-5 space-y-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                <li>To create a world where quality education is accessible to everyone.</li>
                <li>Empowering learners to achieve their personal and professional goals.</li>
              </ul>
            </div>
            {/* Mission Card */}
            <div className={
              `rounded-2xl shadow-lg p-8 flex flex-col items-center ` +
              (theme === 'dark' ? 'bg-[#181818]' : 'bg-gray-50')
            }>
              <div className="bg-[#00BFFF] text-[#00bfff] rounded-full p-4 mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" /><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#00BFFF' }}>Our Mission</h3>
              <ul className={`text-left list-disc pl-5 text-justify space-y-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                <li>To provide innovative, engaging, and practical learning experiences.</li>
                <li>Bridge knowledge and opportunity for students globally.</li>
              </ul>
            </div>
            {/* Values Card */}
            <div className={
              `rounded-2xl shadow-lg p-8 flex flex-col items-center ` +
              (theme === 'dark' ? 'bg-[#181818]' : 'bg-gray-50')
            }>
              <div className="bg-[#00BFFF] rounded-full p-4 mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8l-4 4h8l-4-4z" /><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#00BFFF' }}>Our Values</h3>
              <ul className={`text-left list-disc text-justify pl-5 space-y-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                <li>Integrity, innovation, and inclusivity in all we do.</li>
                <li>Commitment to lifelong learning and student success.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    {/* End Timeline Section */}
    {/* Awards & Certificates Section */}
    <section className={
      `w-full py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
    }>
      <div className="max-w-7xl mx-auto px-6 text-justify lg:px-8 grid  lg:grid-cols-2 gap-27 items-center">
        {/* Content Left */}
        <div>
          <h2 className="text-4xl font-bold mb-6" style={{ color: '#00BFFF' }}>{sectionText.awardsTitle[language]}</h2>
          <p className={`text-lg mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{language === 'en' ? 'Our commitment to excellence has been recognized by industry leaders and educational organizations. Over the years, we have received numerous awards and certificates for innovation, impact, and quality in financial education and services.' : language === 'ar' ? 'لقد تم الاعتراف بالتزامنا بالتميز من قبل قادة الصناعة والمنظمات التعليمية. على مر السنين، حصلنا على العديد من الجوائز والشهادات للابتكار والتأثير والجودة في التعليم والخدمات المالية.' : 'המחויבות שלנו למצוינות זכתה להכרה על ידי מובילי תעשייה וארגונים חינוכיים. לאורך השנים קיבלנו פרסים ותעודות רבים על חדשנות, השפעה ואיכות בחינוך ושירותים פיננסיים.'}</p>
          <ul className={`list-disc pl-5 space-y-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
            {awardsList[language].map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        {/* Image Right */}
        <div className="flex justify-center">
          <img src={missionImg} alt="Awards & Certificates" className="rounded-2xl shadow-xl w-full max-w-md object-cover" />
        </div>
      </div>
    </section>


    <section className={
      `w-full py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00BFFF]'}`
    }>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-10" style={{ color: '#FFF' }}>{sectionText.instructorsTitle[language]}</h2>
        <div className="grid  lg:grid-cols-3 gap-10">
          {instructorsList[language].map((inst, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <img src={[e1,e2,e3,e4,e5,e6][idx]} alt={`Instructor ${idx+1}`} className="w-40 h-40 object-cover rounded-full shadow-lg mb-4" />
              <h3 className="text-xl font-bold mb-2" style={{ color: '#FFF' }}>{inst.name}</h3>
              <p className={theme === 'dark' ? 'text-gray-200 text-center' : 'text-gray-700 text-center'}>{inst.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>


    <section className={
      `py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
    }>
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className={`text-4xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-black'}`}
          dangerouslySetInnerHTML={{ __html: sectionText.communityImpact[language] }}
        />
        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {communityProgramsTranslations[language].map((program, index) => (
            <div
              key={index}
              className={`pt-3 pb-6 px-6 rounded-lg shadow-md flex flex-col justify-between ${theme === 'dark' ? 'bg-[#222]' : 'bg-white'}`}
            >
              <div>
                <h3 className={`text-xl text-justify font-semibold mb-2 ${theme === 'dark' ? 'text-[#00BFFF]' : ''}`}>{program.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200 text-justify mb-3' : 'text-gray-700 text-justify mb-3'}>{program.description}</p>
              </div>
              <div className="flex justify-center">
                <span className="inline-block bg-[#00BFFF] rounded-full text-white font-semibold align-middle px-4 py-2">
                  {program.stat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



    
    </div>
  );
}

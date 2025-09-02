import React from "react";
import blogHero from "../assets/blog.mp4";
import { Brain, Code, BarChart3 } from "lucide-react";
import blog1 from "../assets/blog1.jpeg";
import blog2 from "../assets/blog2.webp";
import blog3 from "../assets/blog3.avif";
import { Link } from "react-router-dom";
import { useLanguage } from '../context/LanguageContext';

const blogTranslations = {
  heroTitle: {
    en: 'Explore Our <span style="color: #00bfff">Blogs</span>',
    ar: 'استكشف <span style="color: #00bfff">مدوناتنا</span>',
    he: 'גלו את <span style="color: #00bfff">הבלוגים שלנו</span>'
  },
  heroDesc: {
    en: 'Stay updated with the latest insights, trends, and knowledge in <span class="font-semibold" style="color: #00bfff">AI, Web Development</span>, Data Science, and more. Learn and grow with us!',
    ar: 'ابق على اطلاع بأحدث الرؤى والاتجاهات والمعرفة في <span class="font-semibold" style="color: #00bfff">الذكاء الاصطناعي، تطوير الويب</span>، علم البيانات والمزيد. تعلم وتطور معنا!',
    he: 'הישארו מעודכנים עם התובנות, המגמות והידע האחרונים ב-<span class="font-semibold" style="color: #00bfff">בינה מלאכותית, פיתוח אתרים</span>, מדעי הנתונים ועוד. למדו והתפתחו איתנו!'
  },
  latestTitle: {
    en: 'Latest <span class="text-[#00bfff]">Blogs</span>',
    ar: 'أحدث <span class="text-[#00bfff]">المدونات</span>',
    he: 'הבלוגים <span class="text-[#00bfff]">החדשים</span>'
  },
  noBlogs: {
    en: 'No blogs added yet.',
    ar: 'لم تتم إضافة أي مدونات بعد.',
    he: 'לא נוספו בלוגים עדיין.'
  },
  featuredTitle: {
    en: 'Featured <span style="color: #fff">Articles</span>',
    ar: 'مقالات <span style="color: #fff">مميزة</span>',
    he: 'מאמרים <span style="color: #fff">נבחרים</span>'
  },
  categoriesTitle: {
    en: 'Explore by <span style="color: #00bfff">Categories</span>',
    ar: 'استكشف حسب <span style="color: #00bfff">الفئات</span>',
    he: 'גלו לפי <span style="color: #00bfff">קטגוריות</span>'
  },
  categoriesDesc: {
    en: 'Our blogs are thoughtfully categorized to help you easily find content that matches your interests—whether it\'s <span class="font-semibold" style="color: #00bfff">AI, Web Development, Data Science,</span> or practical strategies to grow your business.',
    ar: 'مدوناتنا مصنفة بعناية لمساعدتك في العثور بسهولة على المحتوى الذي يناسب اهتماماتك—سواء كان <span class="font-semibold" style="color: #00bfff">الذكاء الاصطناعي، تطوير الويب، علم البيانات،</span> أو استراتيجيات عملية لتنمية عملك.',
    he: 'הבלוגים שלנו מסווגים בקפידה כדי שתוכלו למצוא בקלות תוכן שמתאים לתחומי העניין שלכם—בין אם זה <span class="font-semibold" style="color: #00bfff">בינה מלאכותית, פיתוח אתרים, מדעי הנתונים,</span> או אסטרטגיות מעשיות לצמיחת העסק שלכם.'
  },
  categoriesExtra: {
    en: 'Browse the categories and dive into articles curated to keep you ahead of the curve in technology and industry trends. Whether you’re a beginner exploring new fields, a professional seeking advanced knowledge, or a business leader looking for growth strategies, our blogs provide practical insights, step-by-step guides, and expert opinions tailored to your journey. Stay inspired, stay informed, and stay connected with the ever-evolving digital world.',
    ar: 'تصفح الفئات واغمر في المقالات المختارة لتبقى في المقدمة في التكنولوجيا واتجاهات الصناعة. سواء كنت مبتدئًا تستكشف مجالات جديدة، أو محترفًا يبحث عن معرفة متقدمة، أو قائد أعمال يبحث عن استراتيجيات نمو، توفر مدوناتنا رؤى عملية، وأدلة خطوة بخطوة، وآراء خبراء مصممة خصيصًا لرحلتك. ابقَ ملهمًا، ابقَ مطلعًا، وابقَ متصلاً بالعالم الرقمي المتطور.',
    he: 'דפדפו בקטגוריות וצללו למאמרים שנבחרו לשמור אתכם מובילים בטכנולוגיה ובמגמות התעשייה. בין אם אתם מתחילים, מקצוענים או מובילי עסקים, הבלוגים שלנו מספקים תובנות מעשיות, מדריכים שלב-אחר-שלב ודעות מומחים מותאמות למסע שלכם. הישארו מעוררי השראה, מעודכנים ומחוברים לעולם הדיגיטלי המתפתח.'
  },
  serviceTitle: {
    en: 'Service <span style="color: #fff">Comparison</span>',
    ar: 'مقارنة <span style="color: #fff">الخدمات</span>',
    he: 'השוואת <span style="color: #fff">שירותים</span>'
  },
  featuresTitle: {
    en: 'Features',
    ar: 'المميزات',
    he: 'מאפיינים'
  },
  mythsTitle: {
    en: 'Myths & Facts',
    ar: 'الخرافات والحقائق',
    he: 'מיתוסים ועובדות'
  },
  mythItems: [
    {
      myth: {
        en: 'You need a lot of money to start investing.',
        ar: 'تحتاج إلى الكثير من المال لبدء الاستثمار.',
        he: 'צריך הרבה כסף כדי להתחיל להשקיע.'
      },
      fact: {
        en: 'You can start with small amounts thanks to fractional shares and micro-investing apps.',
        ar: 'يمكنك البدء بمبالغ صغيرة بفضل الأسهم الجزئية وتطبيقات الاستثمار الصغير.',
        he: 'אפשר להתחיל בסכומים קטנים בזכות מניות חלקיות ואפליקציות השקעה זעירה.'
      }
    },
    {
      myth: {
        en: 'Checking your credit score hurts it.',
        ar: 'فحص درجة الائتمان الخاصة بك يضر بها.',
        he: 'בדיקת דירוג האשראי שלך פוגעת בו.'
      },
      fact: {
        en: 'Checking your own score is a soft inquiry and does not affect your credit.',
        ar: 'فحص درجتك بنفسك هو استعلام ناعم ولا يؤثر على رصيدك.',
        he: 'בדיקה עצמית היא בירור רך ואינה משפיעה על דירוג האשראי.'
      }
    },
    {
      myth: {
        en: 'All debt is bad.',
        ar: 'كل الديون سيئة.',
        he: 'כל החוב הוא רע.'
      },
      fact: {
        en: 'Some debt like mortgages or student loans can be good if managed responsibly.',
        ar: 'بعض الديون مثل الرهون العقارية أو قروض الطلاب يمكن أن تكون جيدة إذا تم إدارتها بمسؤولية.',
        he: 'חלק מהחובות כמו משכנתאות או הלוואות סטודנטים יכולים להיות טובים אם מנוהלים באחריות.'
      }
    },
    {
      myth: {
        en: 'Investing is the same as gambling.',
        ar: 'الاستثمار هو نفسه القمار.',
        he: 'השקעה זהה להימורים.'
      },
      fact: {
        en: 'Investing is based on research and growth, while gambling is based on chance.',
        ar: 'الاستثمار يعتمد على البحث والنمو، بينما القمار يعتمد على الحظ.',
        he: 'השקעה מבוססת על מחקר וצמיחה, בעוד שהימורים מבוססים על מזל.'
      }
    },
    {
      myth: {
        en: 'You should always avoid credit cards.',
        ar: 'يجب عليك دائمًا تجنب بطاقات الائتمان.',
        he: 'תמיד צריך להימנע מכרטיסי אשראי.'
      },
      fact: {
        en: 'Credit cards can be useful if used responsibly and paid off monthly.',
        ar: 'بطاقات الائتمان يمكن أن تكون مفيدة إذا تم استخدامها بمسؤولية وتم سدادها شهريًا.',
        he: 'כרטיסי אשראי יכולים להיות שימושיים אם משתמשים בהם באחריות ומשלמים כל חודש.'
      }
    },
    {
      myth: {
        en: 'Renting is throwing money away.',
        ar: 'الإيجار هو إضاعة للمال.',
        he: 'השכירות היא בזבוז כסף.'
      },
      fact: {
        en: 'Renting can be a smart financial choice depending on your goals.',
        ar: 'الإيجار يمكن أن يكون خيارًا ماليًا ذكيًا حسب أهدافك.',
        he: 'השכירות יכולה להיות בחירה פיננסית חכמה בהתאם למטרות שלך.'
      }
    }
  ],
  categories: {
    en: [
      { name: "AI & ML", desc: "Discover the latest in artificial intelligence and machine learning." },
      { name: "Web Development", desc: "Explore modern frameworks, tools, and best practices." },
      { name: "Data Science", desc: "Learn about data analytics, visualization, and insights." },
      { name: "Business & Strategy", desc: "Insights on innovation, startups, and digital transformation." },
    ],
    ar: [
      { name: "الذكاء الاصطناعي وتعلم الآلة", desc: "اكتشف أحدث ما في الذكاء الاصطناعي وتعلم الآلة." },
      { name: "تطوير الويب", desc: "استكشف أحدث الأطر والأدوات وأفضل الممارسات." },
      { name: "علم البيانات", desc: "تعرف على تحليلات البيانات والتصورات والرؤى." },
      { name: "الأعمال والاستراتيجية", desc: "رؤى حول الابتكار والشركات الناشئة والتحول الرقمي." },
    ],
    he: [
      { name: "בינה מלאכותית ולמידת מכונה", desc: "גלו את החדש בבינה מלאכותית ולמידת מכונה." },
      { name: "פיתוח אתרים", desc: "גלו מסגרות, כלים ושיטות מודרניות." },
      { name: "מדעי הנתונים", desc: "למדו על ניתוח נתונים, ויזואליזציה ותובנות." },
      { name: "עסקים ואסטרטגיה", desc: "תובנות על חדשנות, סטארטאפים וטרנספורמציה דיגיטלית." },
    ]
  },
  features: {
    en: [
      {
        title: "AI & Machine Learning",
        description:
          "Harness the power of AI and ML to automate processes, gain predictive insights, and build intelligent applications tailored to your business needs.",
      },
      {
        title: "Web Development",
        description:
          "From responsive websites to scalable web apps, our development services ensure seamless user experiences and robust online presence.",
      },
      {
        title: "Data Science",
        description:
          "Transform raw data into meaningful insights with advanced analytics, visualization, and data-driven strategies that boost decision-making.",
      },
    ],
    ar: [
      {
        title: "الذكاء الاصطناعي وتعلم الآلة",
        description:
          "استفد من قوة الذكاء الاصطناعي وتعلم الآلة لأتمتة العمليات، والحصول على رؤى تنبؤية، وبناء تطبيقات ذكية مخصصة لاحتياجات عملك.",
      },
      {
        title: "تطوير الويب",
        description:
          "من المواقع المتجاوبة إلى تطبيقات الويب القابلة للتوسع، تضمن خدماتنا تجارب مستخدم سلسة وحضورًا قويًا على الإنترنت.",
      },
      {
        title: "علم البيانات",
        description:
          "حوّل البيانات الخام إلى رؤى ذات معنى باستخدام التحليلات المتقدمة والتصورات والاستراتيجيات المعتمدة على البيانات التي تعزز اتخاذ القرار.",
      },
    ],
    he: [
      {
        title: "בינה מלאכותית ולמידת מכונה",
        description:
          "נצל את כוח הבינה המלאכותית ולמידת המכונה לאוטומציה, תובנות חיזוי ובניית אפליקציות חכמות מותאמות לעסק שלך.",
      },
      {
        title: "פיתוח אתרים",
        description:
          "מאתרים רספונסיביים ועד אפליקציות רשת ניתנות להרחבה, השירותים שלנו מבטיחים חוויות משתמש חלקות ונוכחות מקוונת חזקה.",
      },
      {
        title: "מדעי הנתונים",
        description:
          "הפוך נתונים גולמיים לתובנות משמעותיות עם אנליטיקה מתקדמת, ויזואליזציה ואסטרטגיות מבוססות נתונים שמקדמות קבלת החלטות.",
      },
    ]
  },
  services: {
    en: [
      { name: "AI & ML", features: ["Predictive Analytics", "Automation", "Chatbots", "Personalization"] },
      { name: "Web Development", features: ["Responsive Design", "SEO Friendly", "Modern Frameworks", "Performance Optimized"] },
      { name: "Data Science", features: ["Data Cleaning", "Visualization", "Dashboards", "Advanced Insights"] },
      { name: "Business Strategy", features: ["Market Research", "Growth Planning", "Digital Strategy", "Innovation Support"] },
    ],
    ar: [
      { name: "الذكاء الاصطناعي وتعلم الآلة", features: ["تحليلات تنبؤية", "أتمتة", "روبوتات الدردشة", "تخصيص"] },
      { name: "تطوير الويب", features: ["تصميم متجاوب", "صديق لمحركات البحث", "أطر حديثة", "أداء محسن"] },
      { name: "علم البيانات", features: ["تنظيف البيانات", "تصور البيانات", "لوحات المعلومات", "رؤى متقدمة"] },
      { name: "استراتيجية الأعمال", features: ["بحث السوق", "تخطيط النمو", "استراتيجية رقمية", "دعم الابتكار"] },
    ],
    he: [
      { name: "בינה מלאכותית ולמידת מכונה", features: ["אנליטיקה חיזוי", "אוטומציה", "צ׳אטבוטים", "התאמה אישית"] },
      { name: "פיתוח אתרים", features: ["עיצוב רספונסיבי", "ידידותי למנועי חיפוש", "מסגרות מודרניות", "ביצועים מיטביים"] },
      { name: "מדעי הנתונים", features: ["ניקוי נתונים", "ויזואליזציה", "לוחות מחוונים", "תובנות מתקדמות"] },
      { name: "אסטרטגיית עסקים", features: ["מחקר שוק", "תכנון צמיחה", "אסטרטגיה דיגיטלית", "תמיכה בחדשנות"] },
    ]
  }
};


export default function BlogHero() {
  const { language, isRTL } = useLanguage();
  // Theme state synced with Header
  const [theme, setTheme] = React.useState('light');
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
  // Read blogs from localStorage
  const [latestBlogs, setLatestBlogs] = React.useState([]);
  React.useEffect(() => {
    const stored = localStorage.getItem("blogs");
    if (stored) {
      setLatestBlogs(JSON.parse(stored));
    }
  }, []);

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center" style={{ color: theme === 'dark' ? '#fff' : '#222' }}>
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={blogHero}
          autoPlay
          muted
          loop
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
        {/* Content */}
        <div className="relative text-center px-6" style={{ color: theme === 'dark' ? '#fff' : '#fff' }}>
          <h1 className="text-4xl md:text-6xl font-bold mb-4" dangerouslySetInnerHTML={{ __html: blogTranslations.heroTitle[language] }}></h1>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: blogTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Latest Blogs Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`}> 
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" dangerouslySetInnerHTML={{ __html: blogTranslations.latestTitle[language] }}></h2>
          {latestBlogs.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {latestBlogs.map((blog, idx) => (
                <article key={idx} className={`rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden ${theme === 'dark' ? 'bg-[#222] text-white' : 'bg-gray-50 text-black'}`}>
                  <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{blog.title}</h3>
                    <p className={`text-sm leading-relaxed mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}`}>{blog.description}</p>
                    <div className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>By {blog.author}</div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{new Date(blog.createdAt).toLocaleString()}</div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className={`text-center text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{blogTranslations.noBlogs[language]}</p>
          )}
        </div>
      </section>
      {/* Featured Articles Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" dangerouslySetInnerHTML={{ __html: blogTranslations.featuredTitle[language] }}></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {blogTranslations.features[language].map((feature, index) => (
              <article
                key={index}
                className={`rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden ${theme === 'dark' ? 'bg-[#222] text-white' : 'bg-gray-50 text-black'}`}
              >
                <img
                  src={index === 0 ? blog1 : index === 1 ? blog2 : blog3}
                  alt={feature.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                  <p className={`text-sm leading-relaxed mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}`}>{feature.description}</p>
                  <Link
                    to={
                      index === 0
                        ? "/blog/1"
                        : index === 1
                        ? "/blog/2"
                        : "/blog/3"
                    }
                    className="text-[#00bfff] font-semibold hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* Categories Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`}> 
        <div className="max-w-7xl mx-auto px-6 grid  md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" dangerouslySetInnerHTML={{ __html: blogTranslations.categoriesTitle[language] }}></h2>
            <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`} dangerouslySetInnerHTML={{ __html: blogTranslations.categoriesDesc[language] }}></p>
            <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{blogTranslations.categoriesExtra[language]}</p>
          </div>
          <div className="grid  sm:grid-cols-2 gap-6">
            {blogTranslations.categories[language].map((cat, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ${theme === 'dark' ? 'bg-[#222] text-white' : 'bg-white text-black'}`}
              >
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#00bfff' }}>{cat.name}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-600'}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00bfff]'}`}> 
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" dangerouslySetInnerHTML={{ __html: blogTranslations.serviceTitle[language] }}></h2>
          <div className="overflow-x-auto">
            <table className={`w-full border rounded-lg shadow-md text-left ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}> 
              <thead className={theme === 'dark' ? 'bg-[#111] text-white' : 'bg-[#000] text-white'}>
                <tr>
                  <th className="px-6 py-3">{blogTranslations.featuresTitle[language]}</th>
                  {blogTranslations.services[language].map((service, idx) => (
                    <th key={idx} className="px-6 py-3 text-center">
                      {service.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={theme === 'dark' ? 'bg-[#222] divide-y divide-gray-700' : 'bg-white divide-y divide-gray-200'}>
                {blogTranslations.services[language][0].features.map((_, i) => (
                  <tr key={i}>
                    <td className={`px-6 py-4 font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                      {blogTranslations.services[language][0].features[i]}
                    </td>
                    {blogTranslations.services[language].map((service, j) => (
                      <td
                        key={j}
                        className={`px-6 py-4 text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
                      >
                        {service.features[i] || "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`}> 
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#00bfff' }} dangerouslySetInnerHTML={{ __html: blogTranslations.mythsTitle[language] }}></h2>
          <div className="grid md:grid-cols-2 gap-10">
            {blogTranslations.mythItems.map((item, idx) => (
              <div className="space-y-4" key={idx}>
                <div className="flex gap-2">
                  <h3 className="text-red-600 font-bold">Myth:</h3>
                  <p className={theme === 'dark' ? 'text-white' : 'text-black'}>{item.myth[language]}</p>
                </div>
                <div className="flex gap-2">
                  <h3 className="text-green-600 font-bold">Fact:</h3>
                  <p className={theme === 'dark' ? 'text-white' : 'text-black'}>{item.fact[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from '../context/LanguageContext';
import serviceHeroVideo from "../assets/servicehero.mp4";
import s1 from "../assets/s1.png";
import s2 from "../assets/s2.jpg";
import s3 from "../assets/s3.jpg";
import s4 from "../assets/s4.jpg";
import s5 from "../assets/s5.jpg";
import s6 from "../assets/s6.jpeg";

const services = [
  {
    title: "Artificial Intelligence & Machine Learning",
    description: "Master AI fundamentals, neural networks, deep learning, and real-world applications. Learn to build intelligent systems, predictive models, and automation tools that solve complex problems in industries like healthcare, finance, robotics, and e-commerce. Gain hands-on experience with popular AI frameworks such as TensorFlow and PyTorch, and understand how to implement AI responsibly and ethically. Explore AI-driven projects including chatbots, recommendation engines, computer vision applications, and natural language processing to prepare for high-demand careers in AI and data science.",
    image: s1,
    link: "/Artificial-Intelligence&Machine-Learning",
  },
  {
    title: "Web Development",
    description: "Learn frontend (React, HTML, CSS, JS) and backend (Node.js, Django) development. Build responsive websites, dynamic web applications, and interactive user interfaces while mastering the latest frameworks, libraries, and best practices. Understand full-stack development concepts, database integration, API creation, and deployment to cloud platforms. Gain practical experience by building real-world projects like e-commerce platforms, portfolio websites, and content management systems, equipping yourself for roles as a full-stack or frontend/back-end developer.",
    image: s2,
    link: "/web-development",
  },
  {
    title: "Data Science & Analytics",
    description: "Analyze data, visualize trends, and create predictive models using Python & R. Gain expertise in data wrangling, statistical analysis, and machine learning algorithms to extract actionable insights. Work with real datasets, perform exploratory data analysis, and communicate findings effectively. Learn advanced topics like data mining, big data analytics, and business intelligence. Develop skills for careers as data analysts, data engineers, or data scientists across technology, finance, healthcare, and marketing sectors.",
    image: s3,
    link: "/DataScience&Analytics",
  },
  {
    title: "Blockchain & Cryptocurrency",
    description: "Understand blockchain technology, smart contracts, and cryptocurrency development. Learn how decentralized systems work, develop secure blockchain applications, and explore opportunities in NFTs, DeFi, and digital asset management. Gain practical experience with Ethereum, Solidity, and other blockchain platforms. Explore real-world use cases including supply chain management, voting systems, digital identity verification, and cryptocurrency trading. Prepare for in-demand careers in blockchain development, crypto analysis, and decentralized finance solutions.",
    image: s4,
    link: "/Blockchain&Cryptocurrency",
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    description: "Protect networks, perform penetration testing, and secure applications. Learn to identify vulnerabilities, implement security protocols, and defend against cyber threats to ensure data privacy and integrity. Explore real-world attack simulations, network defense strategies, and compliance standards such as GDPR and ISO. Gain hands-on experience with security tools, intrusion detection, malware analysis, and incident response. Build the expertise required to become a cybersecurity specialist, ethical hacker, or security consultant.",
    image: s5,
    link: "/Cybersecurity&Ethical-Hacking",
  },
  {
    title: "Cloud Computing & DevOps",
    description: "Learn AWS, Azure, CI/CD pipelines, Docker, and Kubernetes for cloud solutions. Gain skills to design scalable cloud architectures, automate deployments, and manage infrastructure efficiently. Understand DevOps culture, monitoring, and continuous delivery practices, enabling you to build reliable, scalable, and high-performance cloud-based applications. Work on real-world cloud projects, implement serverless architectures, and optimize costs. Prepare for roles as cloud engineers, DevOps engineers, or system administrators in modern IT environments.",
    image: s6,
    link: "/CloudComputing&DevOps",
  },
];

const serviceTranslations = {
  heroTitle: {
    en: 'Elevate Your <span style="color: #00bfff">Experience</span>',
    ar: 'ارتقِ بتجربتك <span style=\"color: #00bfff\">للأعلى</span>',
    he: 'שדרג את <span style=\"color: #00bfff\">החוויה שלך</span>'
  },
  heroDesc: {
    en: 'Explore our curated services in Artificial Intelligence, Web Development, Data Science, Blockchain, Cybersecurity, and Cloud Computing. Tailored solutions that empower your learning journey and help you achieve your career goals.',
    ar: 'استكشف خدماتنا المختارة في الذكاء الاصطناعي، تطوير الويب، علم البيانات، البلوك تشين، الأمن السيبراني، والحوسبة السحابية. حلول مصممة خصيصًا لتمكين رحلتك التعليمية ومساعدتك على تحقيق أهدافك المهنية.',
    he: 'גלה את השירותים המובחרים שלנו בבינה מלאכותית, פיתוח אתרים, מדעי הנתונים, בלוקצ׳יין, סייבר ומחשוב ענן. פתרונות מותאמים אישית שמעצימים את מסע הלמידה שלך ועוזרים לך להשיג מטרות קריירה.'
  },
  exploreTitle: {
    en: 'Explore Our Expertise',
    ar: 'استكشف خبراتنا',
    he: 'גלה את המומחיות שלנו'
  },
  services: {
    en: [
      {
        title: "Artificial Intelligence & Machine Learning",
        description: "Master AI fundamentals, neural networks, deep learning, and real-world applications. Learn to build intelligent systems, predictive models, and automation tools that solve complex problems in industries like healthcare, finance, robotics, and e-commerce. Gain hands-on experience with popular AI frameworks such as TensorFlow and PyTorch, and understand how to implement AI responsibly and ethically. Explore AI-driven projects including chatbots, recommendation engines, computer vision applications, and natural language processing to prepare for high-demand careers in AI and data science.",
        image: s1,
        link: "/Artificial-Intelligence&Machine-Learning",
      },
      {
        title: "Web Development",
        description: "Learn frontend (React, HTML, CSS, JS) and backend (Node.js, Django) development. Build responsive websites, dynamic web applications, and interactive user interfaces while mastering the latest frameworks, libraries, and best practices. Understand full-stack development concepts, database integration, API creation, and deployment to cloud platforms. Gain practical experience by building real-world projects like e-commerce platforms, portfolio websites, and content management systems, equipping yourself for roles as a full-stack or frontend/back-end developer.",
        image: s2,
        link: "/web-development",
      },
      {
        title: "Data Science & Analytics",
        description: "Analyze data, visualize trends, and create predictive models using Python & R. Gain expertise in data wrangling, statistical analysis, and machine learning algorithms to extract actionable insights. Work with real datasets, perform exploratory data analysis, and communicate findings effectively. Learn advanced topics like data mining, big data analytics, and business intelligence. Develop skills for careers as data analysts, data engineers, or data scientists across technology, finance, healthcare, and marketing sectors.",
        image: s3,
        link: "/DataScience&Analytics",
      },
      {
        title: "Blockchain & Cryptocurrency",
        description: "Understand blockchain technology, smart contracts, and cryptocurrency development. Learn how decentralized systems work, develop secure blockchain applications, and explore opportunities in NFTs, DeFi, and digital asset management. Gain practical experience with Ethereum, Solidity, and other blockchain platforms. Explore real-world use cases including supply chain management, voting systems, digital identity verification, and cryptocurrency trading. Prepare for in-demand careers in blockchain development, crypto analysis, and decentralized finance solutions.",
        image: s4,
        link: "/Blockchain&Cryptocurrency",
      },
      {
        title: "Cybersecurity & Ethical Hacking",
        description: "Protect networks, perform penetration testing, and secure applications. Learn to identify vulnerabilities, implement security protocols, and defend against cyber threats to ensure data privacy and integrity. Explore real-world attack simulations, network defense strategies, and compliance standards such as GDPR and ISO. Gain hands-on experience with security tools, intrusion detection, malware analysis, and incident response. Build the expertise required to become a cybersecurity specialist, ethical hacker, or security consultant.",
        image: s5,
        link: "/Cybersecurity&Ethical-Hacking",
      },
      {
        title: "Cloud Computing & DevOps",
        description: "Learn AWS, Azure, CI/CD pipelines, Docker, and Kubernetes for cloud solutions. Gain skills to design scalable cloud architectures, automate deployments, and manage infrastructure efficiently. Understand DevOps culture, monitoring, and continuous delivery practices, enabling you to build reliable, scalable, and high-performance cloud-based applications. Work on real-world cloud projects, implement serverless architectures, and optimize costs. Prepare for roles as cloud engineers, DevOps engineers, or system administrators in modern IT environments.",
        image: s6,
        link: "/CloudComputing&DevOps",
      },
    ],
    ar: [
      {
        title: "الذكاء الاصطناعي وتعلم الآلة",
        description: "أتقن أساسيات الذكاء الاصطناعي والشبكات العصبية والتعلم العميق والتطبيقات الواقعية. تعلم بناء أنظمة ذكية ونماذج تنبؤية وأدوات أتمتة لحل المشكلات المعقدة في الصناعات مثل الرعاية الصحية والمالية والروبوتات والتجارة الإلكترونية. احصل على خبرة عملية مع أطر الذكاء الاصطناعي الشهيرة مثل TensorFlow وPyTorch، وافهم كيفية تطبيق الذكاء الاصطناعي بمسؤولية وأخلاقية. استكشف مشاريع الذكاء الاصطناعي مثل روبوتات الدردشة ومحركات التوصية وتطبيقات الرؤية الحاسوبية ومعالجة اللغة الطبيعية للتحضير لوظائف مطلوبة في الذكاء الاصطناعي وعلوم البيانات.",
        image: s1,
        link: "/Artificial-Intelligence&Machine-Learning",
      },
      {
        title: "تطوير الويب",
        description: "تعلم تطوير الواجهة الأمامية (React، HTML، CSS، JS) والخلفية (Node.js، Django). أنشئ مواقع ويب متجاوبة وتطبيقات ويب ديناميكية وواجهات مستخدم تفاعلية مع إتقان أحدث الأطر والمكتبات وأفضل الممارسات. افهم مفاهيم التطوير الكامل، تكامل قواعد البيانات، إنشاء واجهات برمجة التطبيقات، والنشر على السحابة. احصل على خبرة عملية من خلال بناء مشاريع واقعية مثل منصات التجارة الإلكترونية ومواقع المحافظ وأنظمة إدارة المحتوى، لتكون مؤهلاً لوظائف مطور كامل أو واجهة أمامية/خلفية.",
        image: s2,
        link: "/web-development",
      },
      {
        title: "علم البيانات والتحليلات",
        description: "حلل البيانات، تصور الاتجاهات، وأنشئ نماذج تنبؤية باستخدام Python وR. اكتسب خبرة في معالجة البيانات، التحليل الإحصائي، وخوارزميات تعلم الآلة لاستخراج رؤى قابلة للتنفيذ. اعمل مع مجموعات بيانات حقيقية، وقم بتحليل استكشافي للبيانات، وقدم النتائج بفعالية. تعلم مواضيع متقدمة مثل التنقيب عن البيانات، تحليلات البيانات الضخمة، وذكاء الأعمال. طور مهارات لوظائف محلل بيانات، مهندس بيانات، أو عالم بيانات في مجالات التكنولوجيا والمالية والرعاية الصحية والتسويق.",
        image: s3,
        link: "/DataScience&Analytics",
      },
      {
        title: "البلوك تشين والعملات الرقمية",
        description: "افهم تقنية البلوك تشين، العقود الذكية، وتطوير العملات الرقمية. تعلم كيفية عمل الأنظمة اللامركزية، وطور تطبيقات بلوك تشين آمنة، واستكشف الفرص في NFTs وDeFi وإدارة الأصول الرقمية. احصل على خبرة عملية مع Ethereum وSolidity ومنصات بلوك تشين أخرى. استكشف حالات استخدام واقعية مثل إدارة سلسلة التوريد، أنظمة التصويت، التحقق من الهوية الرقمية، وتداول العملات الرقمية. استعد لوظائف مطلوبة في تطوير البلوك تشين، تحليل العملات الرقمية، وحلول التمويل اللامركزي.",
        image: s4,
        link: "/Blockchain&Cryptocurrency",
      },
      {
        title: "الأمن السيبراني والاختراق الأخلاقي",
        description: "احمِ الشبكات، نفذ اختبارات الاختراق، وأمّن التطبيقات. تعلم كيفية تحديد الثغرات، تنفيذ بروتوكولات الأمان، والدفاع ضد التهديدات السيبرانية لضمان خصوصية البيانات وسلامتها. استكشف محاكاة الهجمات الواقعية، استراتيجيات الدفاع عن الشبكة، ومعايير الامتثال مثل GDPR وISO. احصل على خبرة عملية مع أدوات الأمان، اكتشاف التسلل، تحليل البرمجيات الضارة، والاستجابة للحوادث. طور الخبرة المطلوبة لتصبح متخصصًا في الأمن السيبراني، مخترقًا أخلاقيًا، أو مستشار أمان.",
        image: s5,
        link: "/Cybersecurity&Ethical-Hacking",
      },
      {
        title: "الحوسبة السحابية وDevOps",
        description: "تعلم AWS وAzure وخطوط CI/CD وDocker وKubernetes لحلول السحابة. اكتسب مهارات تصميم بنى سحابية قابلة للتوسع، أتمتة النشر، وإدارة البنية التحتية بكفاءة. افهم ثقافة DevOps، المراقبة، وممارسات التسليم المستمر، مما يمكّنك من بناء تطبيقات سحابية موثوقة وقابلة للتوسع وعالية الأداء. اعمل على مشاريع سحابية واقعية، نفذ بنى بدون خوادم، وحسّن التكاليف. استعد لوظائف مهندس سحابة، مهندس DevOps، أو مسؤول أنظمة في بيئات تكنولوجيا المعلومات الحديثة.",
        image: s6,
        link: "/CloudComputing&DevOps",
      },
    ],
    he: [
      {
        title: "בינה מלאכותית ולמידת מכונה",
        description: "שלוט ביסודות הבינה המלאכותית, רשתות עצביות, למידה עמוקה ויישומים מעשיים. למד לבנות מערכות חכמות, מודלים חזויים וכלי אוטומציה לפתרון בעיות מורכבות בענפים כמו בריאות, פיננסים, רובוטיקה ומסחר אלקטרוני. קבל ניסיון מעשי עם מסגרות AI פופולריות כמו TensorFlow ו-PyTorch, והבין כיצד ליישם AI באחריות ובאתיקה. גלה פרויקטים מבוססי AI כולל צ׳אטבוטים, מנועי המלצות, יישומי ראייה ממוחשבת ועיבוד שפה טבעית כדי להתכונן לקריירות מבוקשות ב-AI ומדעי הנתונים.",
        image: s1,
        link: "/Artificial-Intelligence&Machine-Learning",
      },
      {
        title: "פיתוח אתרים",
        description: "למד פיתוח פרונטאנד (React, HTML, CSS, JS) ובאקאנד (Node.js, Django). בנה אתרים רספונסיביים, אפליקציות רשת דינמיות וממשקי משתמש אינטראקטיביים תוך שליטה במסגרות, ספריות ושיטות מודרניות. הבן מושגים של פיתוח מלא, אינטגרציה עם מסדי נתונים, יצירת API ופריסה לענן. קבל ניסיון מעשי בבניית פרויקטים אמיתיים כמו פלטפורמות מסחר אלקטרוני, אתרי פורטפוליו ומערכות ניהול תוכן, והכן את עצמך לתפקידים כמפתח פולסטאק או פרונטאנד/באקאנד.",
        image: s2,
        link: "/web-development",
      },
      {
        title: "מדעי הנתונים וניתוחים",
        description: "נתח נתונים, ויזואליזציה של מגמות ובנה מודלים חזויים באמצעות Python ו-R. רכש מומחיות בניקוי נתונים, ניתוח סטטיסטי ואלגוריתמים של למידת מכונה להפקת תובנות מעשיות. עבוד עם מערכי נתונים אמיתיים, בצע ניתוח נתונים חוקר והצג ממצאים ביעילות. למד נושאים מתקדמים כמו כריית נתונים, אנליטיקה של נתוני עתק ובינה עסקית. פתח מיומנויות לקריירות כאנליסט נתונים, מהנדס נתונים או מדען נתונים בטכנולוגיה, פיננסים, בריאות ושיווק.",
        image: s3,
        link: "/DataScience&Analytics",
      },
      {
        title: "בלוקצ׳יין ומטבעות קריפטוגרפיים",
        description: "הבין טכנולוגיית בלוקצ׳יין, חוזים חכמים ופיתוח מטבעות קריפטוגרפיים. למד כיצד מערכות מבוזרות פועלות, פתח אפליקציות בלוקצ׳יין מאובטחות וחקור הזדמנויות ב-NFTs, DeFi וניהול נכסים דיגיטליים. קבל ניסיון מעשי עם Ethereum, Solidity ופלטפורמות בלוקצ׳יין נוספות. גלה מקרי שימוש אמיתיים כולל ניהול שרשרת אספקה, מערכות הצבעה, אימות זהות דיגיטלית ומסחר במטבעות קריפטוגרפיים. התכונן לקריירות מבוקשות בפיתוח בלוקצ׳יין, ניתוח קריפטו ופתרונות פיננסים מבוזרים.",
        image: s4,
        link: "/Blockchain&Cryptocurrency",
      },
      {
        title: "סייבר והאקינג אתי",
        description: "הגן על רשתות, בצע בדיקות חדירה ואבטח אפליקציות. למד לזהות חולשות, ליישם פרוטוקולי אבטחה ולהגן מפני איומי סייבר כדי להבטיח פרטיות ושלמות נתונים. גלה סימולציות תקיפה אמיתיות, אסטרטגיות הגנה על רשת ותקני תאימות כמו GDPR ו-ISO. קבל ניסיון מעשי עם כלי אבטחה, זיהוי חדירות, ניתוח נוזקות ותגובה לאירועים. פתח מומחיות הנדרשת להיות מומחה סייבר, האקר אתי או יועץ אבטחה.",
        image: s5,
        link: "/Cybersecurity&Ethical-Hacking",
      },
      {
        title: "מחשוב ענן ו-DevOps",
        description: "למד AWS, Azure, CI/CD, Docker ו-Kubernetes לפתרונות ענן. רכש מיומנויות לתכנון ארכיטקטורות ענן ניתנות להרחבה, אוטומציה של פריסות וניהול תשתיות ביעילות. הבן תרבות DevOps, ניטור ושיטות אספקה רציפה, המאפשרות לך לבנות אפליקציות ענן אמינות, ניתנות להרחבה וביצועים גבוהים. עבוד על פרויקטים אמיתיים בענן, יישם ארכיטקטורות ללא שרתים וייעל עלויות. התכונן לתפקידים כמהנדס ענן, מהנדס DevOps או מנהל מערכות בסביבות IT מודרניות.",
        image: s6,
        link: "/CloudComputing&DevOps",
      },
    ]
  },
  howToTitle: {
    en: 'How to Get Started',
    ar: 'كيف تبدأ',
    he: 'איך מתחילים'
  },
  steps: {
    en: [
      { title: 'Browse Services', desc: 'Explore our range of technology and career-focused services to find what fits your goals.' },
      { title: 'Connect with Experts', desc: 'Reach out to our instructors and advisors for guidance and personalized recommendations.' },
      { title: 'Enroll & Learn', desc: 'Sign up for courses, workshops, or consulting sessions and start your learning journey.' },
      { title: 'Achieve Success', desc: 'Apply your new skills, earn certificates, and advance your career with our support.' },
    ],
    ar: [
      { title: 'تصفح الخدمات', desc: 'استكشف مجموعة خدماتنا التقنية والمهنية للعثور على ما يناسب أهدافك.' },
      { title: 'تواصل مع الخبراء', desc: 'تواصل مع مدربينا ومستشارينا للحصول على إرشادات وتوصيات مخصصة.' },
      { title: 'سجل وتعلم', desc: 'سجل في الدورات أو الورش أو جلسات الاستشارة وابدأ رحلتك التعليمية.' },
      { title: 'حقق النجاح', desc: 'طبق مهاراتك الجديدة، احصل على شهادات، وارتقِ بمسيرتك المهنية بدعمنا.' },
    ],
    he: [
      { title: 'עיין בשירותים', desc: 'גלה את מגוון השירותים הטכנולוגיים והמקצועיים שלנו כדי למצוא מה מתאים למטרותיך.' },
      { title: 'התחבר למומחים', desc: 'פנה למדריכים וליועצים שלנו לקבלת הדרכה והמלצות מותאמות אישית.' },
      { title: 'הירשם ולמד', desc: 'הירשם לקורסים, סדנאות או ייעוץ והתחל את מסע הלמידה שלך.' },
      { title: 'השג הצלחה', desc: 'השתמש בכישורים החדשים שלך, קבל תעודות וקדם את הקריירה שלך בעזרתנו.' },
    ]
  },
  pricingTitle: {
    en: 'Our Pricing Plans',
    ar: 'خطط التسعير لدينا',
    he: 'תוכניות התמחור שלנו'
  },
  pricing: {
    en: [
      {
        name: 'Basic',
        price: '$19/mo',
        features: ['Access to 3 courses', 'Community Support', 'Certificate of Completion'],
        button: 'Choose Basic'
      },
      {
        name: 'Pro',
        price: '$49/mo',
        features: ['Access to all courses', 'Priority Support', 'Certificate & Projects', 'Monthly Webinars'],
        button: 'Choose Pro'
      },
      {
        name: 'Enterprise',
        price: '$99/mo',
        features: ['Unlimited Users', 'Dedicated Account Manager', 'Custom Integrations', 'All Pro Features'],
        button: 'Contact Sales'
      }
    ],
    ar: [
      {
        name: 'أساسي',
        price: '$19/شهر',
        features: ['الوصول إلى 3 دورات', 'دعم المجتمع', 'شهادة إتمام'],
        button: 'اختر الأساسي'
      },
      {
        name: 'احترافي',
        price: '$49/شهر',
        features: ['الوصول إلى جميع الدورات', 'دعم أولوية', 'شهادة ومشاريع', 'ندوات شهرية'],
        button: 'اختر الاحترافي'
      },
      {
        name: 'مؤسسات',
        price: '$99/شهر',
        features: ['مستخدمون غير محدودين', 'مدير حساب مخصص', 'تكاملات مخصصة', 'جميع ميزات الاحترافي'],
        button: 'اتصل بالمبيعات'
      }
    ],
    he: [
      {
        name: 'בסיסי',
        price: '$19/חודש',
        features: ['גישה ל-3 קורסים', 'תמיכה קהילתית', 'תעודת סיום'],
        button: 'בחר בסיסי'
      },
      {
        name: 'מקצועי',
        price: '$49/חודש',
        features: ['גישה לכל הקורסים', 'תמיכה עדיפה', 'תעודה & פרויקטים', 'וובינרים חודשיים'],
        button: 'בחר מקצועי'
      },
      {
        name: 'ארגוני',
        price: '$99/חודש',
        features: ['משתמשים ללא הגבלה', 'מנהל חשבון ייעודי', 'אינטגרציות מותאמות אישית', 'כל תכונות המקצועי'],
        button: 'צור קשר עם מכירות'
      }
    ]
  },
  techTitle: {
    en: 'Technology & Tools',
    ar: 'التقنيات والأدوات',
    he: 'טכנולוגיה וכלים'
  },
  techDesc: {
    en: 'We empower your learning with the latest industry-standard technologies and tools, ensuring you gain hands-on experience that truly matters. Our programs go beyond theory, focusing on practical application through real projects, case studies, and interactive challenges. Every course is designed in collaboration with industry experts, so you learn the exact skills companies are looking for today. With dedicated mentorship and continuous feedback, we help you build confidence alongside your technical expertise. Whether you are starting your career or upgrading your skills.',
    ar: 'نمكنك من التعلم باستخدام أحدث التقنيات والأدوات القياسية في الصناعة، لضمان حصولك على خبرة عملية حقيقية. برامجنا تتجاوز النظرية، وتركز على التطبيق العملي من خلال مشاريع واقعية ودراسات حالة وتحديات تفاعلية. كل دورة مصممة بالتعاون مع خبراء الصناعة، لتتعلم المهارات التي تبحث عنها الشركات اليوم. مع الإرشاد المخصص والتغذية الراجعة المستمرة، نساعدك على بناء الثقة جنبًا إلى جنب مع خبرتك التقنية. سواء كنت تبدأ حياتك المهنية أو تطور مهاراتك.',
    he: 'אנו מעצימים את הלמידה שלך עם הטכנולוגיות והכלים המתקדמים ביותר בתעשייה, כדי להבטיח שתרכוש ניסיון מעשי אמיתי. התוכניות שלנו מעבר לתיאוריה, מתמקדות ביישום מעשי דרך פרויקטים אמיתיים, מחקרי מקרה ואתגרים אינטראקטיביים. כל קורס מעוצב בשיתוף עם מומחי תעשייה, כך שתלמד את הכישורים המדויקים שחברות מחפשות היום. עם חונכות ייעודית ומשוב מתמשך, אנו עוזרים לך לבנות ביטחון לצד המומחיות הטכנית שלך. בין אם אתה מתחיל קריירה או משדרג את הכישורים שלך.'
  },
  techBoxes: {
    en: [
      { title: 'AI & Machine Learning', items: ['TensorFlow', 'PyTorch'] },
      { title: 'Web Development', items: ['React', 'Node.js', 'Django'] },
      { title: 'Data Science & Analytics', items: ['Python', 'R', 'Tableau'] },
      { title: 'Blockchain & Cloud', items: ['Ethereum', 'Solidity', 'AWS', 'Docker'] },
    ],
    ar: [
      { title: 'الذكاء الاصطناعي وتعلم الآلة', items: ['TensorFlow', 'PyTorch'] },
      { title: 'تطوير الويب', items: ['React', 'Node.js', 'Django'] },
      { title: 'علم البيانات والتحليلات', items: ['Python', 'R', 'Tableau'] },
      { title: 'البلوك تشين والسحابة', items: ['Ethereum', 'Solidity', 'AWS', 'Docker'] },
    ],
    he: [
      { title: 'בינה מלאכותית ולמידת מכונה', items: ['TensorFlow', 'PyTorch'] },
      { title: 'פיתוח אתרים', items: ['React', 'Node.js', 'Django'] },
      { title: 'מדעי הנתונים וניתוחים', items: ['Python', 'R', 'Tableau'] },
      { title: 'בלוקצ׳יין וענן', items: ['Ethereum', 'Solidity', 'AWS', 'Docker'] },
    ]
  },
  joinTitle: {
    en: 'Ready to Join Our Journey?',
    ar: 'هل أنت مستعد للانضمام إلى رحلتنا؟',
    he: 'מוכן להצטרף למסע שלנו?'
  },
  joinDesc: {
    en: 'Become part of our award-winning community and unlock new opportunities for growth, learning, and success. Connect with us today to start your journey!',
    ar: 'كن جزءًا من مجتمعنا الحائز على جوائز وافتح فرصًا جديدة للنمو والتعلم والنجاح. تواصل معنا اليوم لبدء رحلتك!',
    he: 'הפוך לחלק מהקהילה שלנו ופתח הזדמנויות חדשות לצמיחה, למידה והצלחה. צור קשר היום כדי להתחיל את המסע שלך!'
  },
  contactBtn: {
    en: 'Contact Us',
    ar: 'اتصل بنا',
    he: 'צור קשר'
  }
};

export default function ServiceHero() {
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
  const { language, isRTL } = useLanguage();
  return (
    <div className={
      `${theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-black'}`
    } dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={serviceHeroVideo}
          autoPlay
          loop
          muted
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold" style={{ color: theme === 'dark' ? '#fff' : '#fff' }} dangerouslySetInnerHTML={{ __html: serviceTranslations.heroTitle[language] }}></h1>
          <p className={`mt-6 text-xl md:text-2xl max-w-3xl ${theme === 'dark' ? 'text-white' : 'text-white'}`} dangerouslySetInnerHTML={{ __html: serviceTranslations.heroDesc[language] }}></p>
        </div>
      </section>
      {/* Services Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
      }>
        <div className="container mx-auto px-4">
<h2 className="text-4xl font-bold text-center mb-12" style={{ color: '#00BFFF' }}>{serviceTranslations.exploreTitle[language]}</h2>
          <div className="grid gap-12">
            {serviceTranslations.services[language].map((service, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 items-center gap-6"
              >
                <div className={`${index % 2 !== 0 ? "md:order-2" : ""}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 rounded-lg shadow-lg"
                  />
                </div>
                <div className={`${index % 2 !== 0 ? "md:order-1" : ""}`}>
                  <h3 className="text-2xl font-semibold mb-4" style={{ color: '#00BFFF' }}>{service.title}</h3>
                  <p className={(theme === 'dark' ? 'text-gray-200 mb-6' : 'text-gray-700 mb-6') + ' text-justify'}>{service.description}</p>
                  <Link
                    to={service.link}
                    className={
                      `px-6 py-2 font-semibold rounded transition inline-block ` +
                      (theme === 'dark' ? 'bg-[#00BFFF] text-white hover:bg-blue-400' : 'bg-[#00BFFF] text-white hover:bg-blue-600')
                    }
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Service Steps Section */}
      <section className={
        `py-16 ${theme === 'dark' ? 'bg-[#222]' : 'bg-[#00BFFF]'}`
      }>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12" style={{ color: '#FFF' }}>{serviceTranslations.howToTitle[language]}</h2>
          <div className="grid md:grid-cols-4 gap-10">
            {serviceTranslations.steps[language].map((step, idx) => (
              <div className="flex flex-col items-center hover:scale-105 transition smooth text-center" key={step.title}>
                <div className={
                  `rounded-full w-20 h-20 flex items-center justify-center mb-4 shadow-lg ` +
                  (theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]')
                }>
                  <span className="text-3xl font-bold" style={{ color: '#00BFFF' }}>{idx + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#FFF' }}>{step.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Pricing Section */}
      <section className={
        `w-full py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
      }>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ color: '#00BFFF' }}>{serviceTranslations.pricingTitle[language]}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {serviceTranslations.pricing[language].map((plan, idx) => (
              <div className={`rounded-2xl shadow-lg p-8 flex flex-col items-center ${theme === 'dark' ? 'bg-[#222] text-white' : 'bg-white text-black'}`} key={plan.name}>
                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-4" style={{ color: '#00BFFF' }}>{plan.price}<span className="text-lg font-normal"></span></div>
                <ul className="mb-6 space-y-2 text-left">
                  {plan.features.map((feature, i) => (
                    <li key={feature}>✔️ {feature}</li>
                  ))}
                </ul>
                <button className={`px-6 py-2 rounded font-semibold transition ${theme === 'dark' ? 'bg-[#00BFFF] text-white hover:bg-blue-400' : 'bg-[#00BFFF] text-white hover:bg-blue-600'}`}>{plan.button}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Technology & Tools Section */}
      <section className={`w-full py-16 ${theme === 'dark' ? 'bg-[#000]' : 'bg-[#00BFFF]'}`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: '#FFF' }}>{serviceTranslations.techTitle[language]}</h2>
          <div className="flex  md:flex-row md:items-start gap-10">
            <div className="md:w-1/2 w-full flex items-center justify-center md:justify-start mb-8 md:mb-0">
              <p
  className={`text-lg text-justify ${
    theme === "dark" ? "text-gray-200" : "text-gray-700"
  }`}
  style={{ maxWidth: "400px" }}
  >
  {serviceTranslations.techDesc[language]}
  </p>
            </div>
            <div className="md:w-1/2 w-full grid  sm:grid-cols-2 gap-6">
              {serviceTranslations.techBoxes[language].map((box, i) => (
                <div className={`p-6 rounded-xl shadow-md ${theme === 'dark' ? 'bg-[#181818] text-white' : 'bg-white text-black'}`} key={box.title}>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#00BFFF' }}>{box.title}</h3>
                  <ul className="list-disc ml-5">
                    {box.items.map((item, j) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className={
        `w-full py-16 ${theme === 'dark' ? 'bg-[#181818]' : 'bg-[#e6f7ff]'}`
      }>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6" style={{ color: '#00BFFF' }}>{serviceTranslations.joinTitle[language]}</h2>
        <p className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{serviceTranslations.joinDesc[language]}</p>
        <a href="/contactus" className={
          `inline-block font-bold py-3 px-8 rounded-full shadow-lg transition ` +
          (theme === 'dark' ? 'bg-[#00BFFF] text-white hover:bg-blue-400' : 'bg-[#00BFFF] text-white hover:bg-[#0099cc]')
        }>{serviceTranslations.contactBtn[language]}</a>
      </div>
    </section>
    </div>
  );
}

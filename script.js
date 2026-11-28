/* =====================================================================
   YOUSSEF WEB ACADEMY — 100% Ready Vanilla JavaScript Application
   Works directly in any browser (file:// or HTTP) with zero build tools!
   ===================================================================== */

(() => {
  "use strict";

  // ===================================================================
  // 1. MULTILINGUAL DICTIONARY (EN / FR / AR / MOROCCAN DARIJA)
  // ===================================================================
  const I18N = {
    en: {
      brand: "Youssef Web Academy",
      tagline: "Master Programming Like a Pro",
      nav: {
        dashboard: "Dashboard",
        courses: "5 Academies",
        lessons: "Lessons",
        editor: "Code Playground",
        exercises: "Auto Exercises",
        exams: "Timed Exams",
        projects: "Projects",
        profile: "Profile & Rank",
        settings: "Settings & AI",
      },
      levels: { all: "All", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", professional: "Professional" },
      ui: {
        welcome: "Welcome back",
        continueLearning: "Continue Learning",
        openAcademy: "Open Academy",
        completed: "Completed",
        markComplete: "Mark Lesson Complete",
        search: "Search...",
        overallProgress: "Overall Progress",
        dailyGoal: "Daily Goal",
        weeklyStats: "Weekly Learning Stats",
        recommended: "Recommended Lessons",
        recent: "Recent Activity",
        badges: "Achievements & Badges",
        noActivity: "No activity yet — start your first lesson!",
        run: "Run Code",
        check: "Check Answer",
        hints: "Hints",
        solution: "Solution",
        reset: "Reset",
        copy: "Copy",
        save: "Save",
        download: "Download",
        clear: "Clear",
      },
    },
    fr: {
      brand: "Youssef Web Academy",
      tagline: "Maîtrisez la programmation comme un pro",
      nav: {
        dashboard: "Tableau de bord",
        courses: "5 Académies",
        lessons: "Leçons",
        editor: "Éditeur de Code",
        exercises: "Exercices Auto",
        exams: "Examens",
        projects: "Projets",
        profile: "Profil & Classement",
        settings: "Paramètres & IA",
      },
      levels: { all: "Tous", beginner: "Débutant", intermediate: "Intermédiaire", advanced: "Avancé", professional: "Professionnel" },
      ui: {
        welcome: "Bon retour",
        continueLearning: "Continuer à apprendre",
        openAcademy: "Ouvrir l'académie",
        completed: "Terminé",
        markComplete: "Valider la leçon",
        search: "Rechercher...",
        overallProgress: "Progression globale",
        dailyGoal: "Objectif du jour",
        weeklyStats: "Statistiques hebdomadaires",
        recommended: "Leçons recommandées",
        recent: "Activité récente",
        badges: "Succès & Badges",
        noActivity: "Aucune activité — commencez votre première leçon !",
        run: "Exécuter",
        check: "Corriger",
        hints: "Indices",
        solution: "Solution",
        reset: "Réinitialiser",
        copy: "Copier",
        save: "Enregistrer",
        download: "Télécharger",
        clear: "Effacer",
      },
    },
    ar: {
      brand: "أكاديمية يوسف للويب",
      tagline: "أتقن البرمجة كالمحترفين",
      nav: {
        dashboard: "لوحة التحكم",
        courses: "الأكاديميات الخمس",
        lessons: "الدروس",
        editor: "محرر الأكواد",
        exercises: "التمارين التلقائية",
        exams: "الامتحانات",
        projects: "المشاريع",
        profile: "الملف الشخصي",
        settings: "الإعدادات والمعلم الذكي",
      },
      levels: { all: "الكل", beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم", professional: "محترف" },
      ui: {
        welcome: "مرحباً بعودتك",
        continueLearning: "متابعة التعلم",
        openAcademy: "ابدأ الأكاديمية",
        completed: "مكتمل",
        markComplete: "إتمام الدرس",
        search: "ابحث...",
        overallProgress: "التقدم العام",
        dailyGoal: "الهدف اليومي",
        weeklyStats: "إحصائيات الأسبوع",
        recommended: "دروس مقترحة",
        recent: "النشاط الأخير",
        badges: "الإنجازات والشارات",
        noActivity: "لا يوجد نشاط بعد — ابدأ أول درس الآن!",
        run: "تشغيل الكود",
        check: "تصحيح الإجابة",
        hints: "تلميحات",
        solution: "الحل",
        reset: "إعادة تعيين",
        copy: "نسخ",
        save: "حفظ",
        download: "تحميل",
        clear: "مسح",
      },
    },
    dr: {
      brand: "أكاديمية يوسف للويب",
      tagline: "تعلم البرمجة من الصفر حتى الاحتراف",
      nav: {
        dashboard: "لوحة التحكم",
        courses: "5 د لأكاديميات",
        lessons: "لدروس",
        editor: "محرر لكود",
        exercises: "تمارين بالتصحيح",
        exams: "لامتحانات",
        projects: "لمشاريع",
        profile: "لپروفيل ولترتيب",
        settings: "لإعدادات ولأستاذ الذكي",
      },
      levels: { all: "الكل", beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم", professional: "محترف" },
      ui: {
        welcome: "مرحبا بيك",
        continueLearning: "كمّل لقراية",
        openAcademy: "دخل للأكاديمية",
        completed: "كمل",
        markComplete: "كملت هاد الدرس",
        search: "قلّب...",
        overallProgress: "التقدم لعام",
        dailyGoal: "لهدف ديال ليوم",
        weeklyStats: "إحصائيات لأسبوع",
        recommended: "دروس كنصحوك بيهم",
        recent: "آخر نشاط",
        badges: "لإنجازات ولباجات",
        noActivity: "مازال ما بديتي — يلاه إبدا أول درس دابا!",
        run: "شغّل لكود",
        check: "صحّح الجواب",
        hints: "تلميحات",
        solution: "لحل",
        reset: "عاود من لول",
        copy: "كوبي",
        save: "سجّل",
        download: "تيليشارجي",
        clear: "مسح",
      },
    },
  };

  // ===================================================================
  // 2. CURRICULUM: 5 ACADEMIES, LESSONS, EXERCISES, PROJECTS & EXAMS
  // ===================================================================
  const COURSES = [
    {
      slug: "html", icon: "📄", color: "#ff6b35",
      title: { en: "HTML5 Academy", fr: "Académie HTML5", ar: "أكاديمية HTML5", dr: "أكاديمية HTML5" },
      desc: {
        en: "Semantic structure, headings, links, images, lists, tables, forms, multimedia, SEO & accessibility.",
        fr: "Structure sémantique, titres, liens, images, listes, tableaux, formulaires, SEO et accessibilité.",
        ar: "البنية الدلالية، العناوين، الروابط، الصور، القوائم، الجداول، النماذج، الوسائط و SEO.",
        dr: "تعلم HTML5 من الصفر: التاغات، الروابط، التصاور، الليستات، الجداول، الفورميات و SEO.",
      },
    },
    {
      slug: "css", icon: "🎨", color: "#00d4ff",
      title: { en: "CSS3 Academy", fr: "Académie CSS3", ar: "أكاديمية CSS3", dr: "أكاديمية CSS3" },
      desc: {
        en: "Selectors, colors, Box Model, Flexbox, CSS Grid, transitions, animations & responsive media queries.",
        fr: "Sélecteurs, couleurs, Box Model, Flexbox, CSS Grid, transitions, animations et responsive.",
        ar: "المحددات، الألوان، نموذج الصندوق، Flexbox و CSS Grid والحركات والتصميم المتجاوب.",
        dr: "تعلّم تزوّق المواقع ب CSS3: الألوان، Flexbox، Grid، الأنيميشن، والريسبونسيف ديزاين.",
      },
    },
    {
      slug: "javascript", icon: "⚡", color: "#ffc800",
      title: { en: "JavaScript Academy", fr: "Académie JavaScript", ar: "أكاديمية جافاسكريبت", dr: "أكاديمية JavaScript" },
      desc: {
        en: "Variables, functions, arrays, objects, DOM, events, localStorage, JSON, Fetch API & async JS.",
        fr: "Variables, fonctions, tableaux, objets, DOM, événements, localStorage, JSON et Fetch API.",
        ar: "المتغيرات، الدوال، المصفوفات، DOM، الأحداث، التخزين المحلي، JSON و Fetch API.",
        dr: "برمج التفاعل فالموقع: المتغيرات، الدوال، DOM، الأحداث، LocalStorage و Async/Fetch.",
      },
    },
    {
      slug: "python", icon: "🐍", color: "#00ffd5",
      title: { en: "Python Academy", fr: "Académie Python", ar: "أكاديمية بايثون", dr: "أكاديمية بايثون" },
      desc: {
        en: "Variables, strings, conditions, loops, functions, collections, OOP & live Pyodide execution.",
        fr: "Variables, chaînes, conditions, boucles, fonctions, collections, POO et exécution Pyodide.",
        ar: "المتغيرات، النصوص، الشروط، الحلقات، الدوال، الهياكل، البرمجة الكائنية مع تشغيل مباشر.",
        dr: "تعلّم بايثون من الزيرو حتى البرمجة الكائنية وجرّب الكود مباشر فالمتصفح.",
      },
    },
    {
      slug: "webdev", icon: "🌐", color: "#b24bff",
      title: { en: "Web Development Pro", fr: "Développement Web Pro", ar: "تطوير الويب الاحترافي", dr: "تطوير الويب كامل" },
      desc: {
        en: "Full integration: HTML + CSS + JS, landing pages, login flows, dashboards, portfolios & deployment.",
        fr: "Intégration HTML + CSS + JS : landing pages, login, dashboards, portfolios et déploiement.",
        ar: "دمج HTML و CSS و JS لبناء صفحات هبوط ولوحات تحكم وأنظمة دخول ونشرها أونلاين.",
        dr: "جمع HTML + CSS + JS وصايب مواقع كاملة احترافية وتعلّم تنشرها أونلاين.",
      },
    },
  ];

  const LESSONS = [
    // HTML
    {
      id: "html-1", course: "html", level: "beginner", xp: 15,
      title: { en: "HTML5 Introduction & Document Structure", fr: "Introduction HTML5 et structure", ar: "مقدمة HTML5 وهيكل المستند", dr: "مقدمة HTML5 والهيكل ديال الصفحة" },
      objectives: ["Understand <!DOCTYPE html>, <html>, <head>, and <body>", "Configure UTF-8 charset and responsive viewport meta tags", "Write your first valid HTML5 page"],
      simple: {
        en: "HTML is the skeleton of every webpage. <head> stores page settings and SEO metadata, while <body> contains all visible headings, paragraphs, images, and buttons.",
        fr: "HTML est le squelette d'une page web : <head> contient les métadonnées, <body> contient le contenu visible.",
        ar: "HTML هي الهيكل العظمي للصفحة: <head> للبيانات الوصفية و <body> للمحتوى المرئي.",
        dr: "HTML هو الهيكل ديال الموقع: <head> فيه إعدادات الصفحة و <body> فيه كلشي اللي كيشوفو الزائر.",
      },
      detailed: "Always start with <!DOCTYPE html> so browsers render in modern standards mode. Add <meta charset='UTF-8'> to support Arabic, French accents, and emojis without garbled characters.",
      practical: "Every website on the internet — from Google to YouTube — sends an HTML5 document first.",
      code: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Salam, World!</h1>\n    <p>Welcome to Youssef Web Academy.</p>\n  </body>\n</html>`,
      expected: "Displays a large heading 'Salam, World!' followed by a welcome paragraph.",
      mistakes: ["Putting <h1> inside <head>", "Forgetting closing tags like </p>", "Skipping <!DOCTYPE html>"],
      notes: ["HTML handles structure; CSS handles design; JavaScript handles interactivity."],
      quiz: { q: "Where does visible content belong in an HTML5 page?", options: ["Inside <head>", "Inside <body>", "Inside <title>", "Before <!DOCTYPE html>"], answer: 1 },
    },
    {
      id: "html-2", course: "html", level: "beginner", xp: 15,
      title: { en: "Headings, Paragraphs & Semantic Text", fr: "Titres, paragraphes et formatage", ar: "العناوين والفقرات وتنسيق النص", dr: "العناوين والفقرات وتنسيق النص" },
      objectives: ["Use heading hierarchy <h1> through <h6>", "Format text with <strong>, <em>, <mark>, <sub>, <sup>", "Structure readable content blocks"],
      simple: {
        en: "Use one <h1> for the main page title, <h2>–<h6> for sub-headings, <p> for paragraphs, and <strong>/<em> for emphasis.",
        fr: "Un seul <h1> par page, <h2>–<h6> pour les sections, <p> pour les paragraphes.",
        ar: "استخدم <h1> واحد للعنوان الرئيسي و <h2>-<h6> للأقسام و <p> للفقرات.",
        dr: "دير غير <h1> واحد للعنوان الكبير، <h2>–<h6> للأقسام الصغار، و <p> للفقرات.",
      },
      detailed: "Search engines and screen readers read your heading levels like a book's table of contents. Style font size with CSS rather than picking wrong heading numbers.",
      practical: "Blog articles, documentation, and e-commerce product pages rely on clear heading hierarchies.",
      code: `<h1>Web Engineering Guide</h1>\n<h2>1. Semantic Text</h2>\n<p>Consistency is <strong>essential</strong> for <em>mastery</em>.</p>\n<p>Formula: H<sub>2</sub>O and 2<sup>8</sup> = 256.</p>`,
      expected: "Structured title, subtitle, bold/italic text, subscript and superscript.",
      mistakes: ["Using multiple <h1> tags for styling", "Using <br><br><br> instead of CSS spacing"],
      notes: ["Prefer <strong> over <b> because it conveys semantic importance."],
      quiz: { q: "Which tag represents the highest-level page heading?", options: ["<h6>", "<h1>", "<head>", "<title>"], answer: 1 },
    },
    {
      id: "html-3", course: "html", level: "beginner", xp: 20,
      title: { en: "Links, Images, Lists, Tables & Media", fr: "Liens, images, listes, tableaux et médias", ar: "الروابط والصور والقوائم والجداول والوسائط", dr: "الروابط، التصاور، الليستات والجداول" },
      objectives: ["Build safe external links with target='_blank' rel='noopener noreferrer'", "Add accessible <img> alt descriptions and <audio>/<video> controls", "Organize data with <ul>, <ol>, and <table>"],
      simple: {
        en: "<a> connects pages, <img> embeds photos with alt text, <ul>/<ol> build lists, and <table> displays structured rows and columns.",
        fr: "<a> crée des liens, <img> affiche des images, <ul>/<ol> des listes et <table> des tableaux.",
        ar: "<a> للروابط، <img> للصور مع alt، و <ul>/<ol> للقوائم، و <table> للبيانات الجدولية.",
        dr: "<a> للروابط، <img> للتصاور ب alt، و <ul>/<ol> لليستات، و <table> للجداول.",
      },
      detailed: "Never use <table> for full-page layout — reserve tables for genuine tabular data like grades or pricing comparisons.",
      practical: "Student scoreboards, product specs, and portfolios combine images, lists, and tables.",
      code: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN Docs</a>\n<img src="https://picsum.photos/280/140" alt="Developer desk" width="280" height="140" />\n<ul>\n  <li>HTML5</li>\n  <li>CSS3</li>\n</ul>`,
      expected: "A clickable external link, a landscape image, and a bullet list.",
      mistakes: ["Missing alt text on images", "Putting plain text inside <ul> without <li>"],
      notes: ["<img> is self-closing and has no </img> tag."],
      quiz: { q: "Which attribute describes an image if it fails to load?", options: ["src", "alt", "href", "rel"], answer: 1 },
    },
    {
      id: "html-4", course: "html", level: "intermediate", xp: 25,
      title: { en: "Forms, Validation, Semantic Landmarks & SEO", fr: "Formulaires, validation, sémantique et SEO", ar: "النماذج والتحقق والوسوم الدلالية و SEO", dr: "لفورميات، التحقق، التاغات الدلالية و SEO" },
      objectives: ["Build validated forms with <label>, <input>, required, minlength", "Structure pages with <header>, <nav>, <main>, <article>, <footer>", "Optimize SEO metadata and accessibility"],
      simple: {
        en: "Forms collect user input with built-in browser validation, while semantic landmarks (<header>, <main>, <article>, <footer>) boost SEO and accessibility.",
        fr: "Les formulaires valident les entrées et les balises sémantiques améliorent le SEO.",
        ar: "النماذج تجمع وتتحقق من المدخلات، والوسوم الدلالية ترفع ترتيب الموقع في جوجل.",
        dr: "لفورميات كيجمعو البيانات ويتحققو منها، والتاغات الدلالية كيعاونو موقعك يطلع فجوجل.",
      },
      detailed: "Always pair every input with a <label for='id'> and include a name attribute. Use exactly one <main> landmark per page.",
      practical: "Login pages, registration forms, and SaaS dashboards all rely on accessible HTML5 forms.",
      code: `<main>\n  <form action="/register" method="POST">\n    <label for="email">Email</label>\n    <input id="email" name="email" type="email" required />\n    <button type="submit">Join Academy</button>\n  </form>\n</main>`,
      expected: "Accessible form that validates email format before submission.",
      mistakes: ["Missing label elements", "Using multiple <main> elements on one page"],
      notes: ["Always re-validate form inputs on your backend server too."],
      quiz: { q: "Which attribute makes an HTML form field mandatory?", options: ["mandatory", "required", "must", "strict"], answer: 1 },
    },

    // CSS
    {
      id: "css-1", course: "css", level: "beginner", xp: 15,
      title: { en: "CSS Selectors, Colors, Typography & Box Model", fr: "Sélecteurs, couleurs, typographie et Box Model", ar: "المحددات والألوان والخطوط ونموذج الصندوق", dr: "السيلوكتورات، الألوان والبوكس موديل" },
      objectives: ["Style elements using tag, .class, #id, and :hover selectors", "Use CSS variables, RGBA, and gradients", "Master padding, border, margin, and box-sizing: border-box"],
      simple: {
        en: "CSS controls every visual detail: colors, fonts, spacing, and borders. Always add * { box-sizing: border-box; } so widths stay predictable.",
        fr: "CSS contrôle couleurs, polices, marges et bordures. Ajoutez toujours box-sizing: border-box.",
        ar: "CSS تتحكم بالألوان والخطوط والمسافات. استخدم box-sizing: border-box دائماً.",
        dr: "CSS كيتحكم فالألوان والخطوط والمسافات. ديما بدا ب box-sizing: border-box.",
      },
      detailed: "Padding is inner spacing inside the border; margin is outer spacing separating elements. CSS specificity prioritizes #id > .class > element tag.",
      practical: "Every modern UI card combines border-radius, padding, subtle borders, and clean contrast.",
      code: `* { box-sizing: border-box; }\n.neon-card {\n  padding: 24px;\n  border-radius: 16px;\n  background: rgba(15, 15, 32, 0.8);\n  border: 1px solid #00d4ff;\n  color: #e6ecff;\n}`,
      expected: "A sleek padded dark card with rounded corners and neon cyan border.",
      mistakes: ["Confusing padding with margin", "Forgetting semicolons between declarations"],
      notes: ["Prefer reusable .classes over #ids when styling components."],
      quiz: { q: "Which CSS property adds space INSIDE an element's border?", options: ["margin", "padding", "gap", "float"], answer: 1 },
    },
    {
      id: "css-2", course: "css", level: "intermediate", xp: 25,
      title: { en: "Flexbox & CSS Grid Layouts", fr: "Mises en page Flexbox et CSS Grid", ar: "تخطيطات Flexbox و CSS Grid", dr: "تصفيف الصفحات ب Flexbox و CSS Grid" },
      objectives: ["Center and align items cleanly with Flexbox", "Build 2D responsive card grids using CSS Grid repeat(auto-fit, minmax())", "Use gap instead of margin hacks"],
      simple: {
        en: "Use Flexbox for 1D rows/columns (navbars, centering) and CSS Grid for 2D layouts (dashboards, multi-column card grids).",
        fr: "Flexbox pour 1 dimension (ligne/colonne), CSS Grid pour 2 dimensions (lignes + colonnes).",
        ar: "Flexbox لبعد واحد (صف أو عمود) و CSS Grid لبعدين (صفوف وأعمدة معاً).",
        dr: "Flexbox للسطر ولا العمود، و CSS Grid للكارطات والجداول اللي فيهم صفوف وعواميد.",
      },
      detailed: "grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); automatically adapts the column count across mobile, tablet, and desktop screens.",
      practical: "This very academy uses Flexbox for the navbar/toolbar and CSS Grid for the academy cards!",
      code: `.center-flex {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 12px;\n}\n.auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 18px;\n}`,
      expected: "Perfectly centered items and a fluid auto-wrapping grid of cards.",
      mistakes: ["Putting justify-content on child items instead of the flex container"],
      notes: ["fr stands for a flexible fraction of available grid space."],
      quiz: { q: "Which CSS layout system controls both rows and columns at the same time?", options: ["CSS Grid", "Float", "Inline-block", "Position"], answer: 0 },
    },
    {
      id: "css-3", course: "css", level: "advanced", xp: 30,
      title: { en: "Transitions, @keyframes Animations, Glassmorphism & Media Queries", fr: "Transitions, animations, glassmorphisme et Media Queries", ar: "الانتقالات والحركات وتأثير الزجاج والتجاوب", dr: "الأنيميشن، تأثير الزجاج والريسبونسيف" },
      objectives: ["Animate smoothly using GPU-friendly transform and opacity", "Write @keyframes animations and backdrop-filter glass effects", "Adapt layouts with mobile-friendly @media queries"],
      simple: {
        en: "Transitions animate hover states smoothly, @keyframes create continuous motion, backdrop-filter blurs behind translucent cards, and @media queries adapt for phones.",
        fr: "transition anime :hover, @keyframes crée des animations, backdrop-filter crée l'effet verre.",
        ar: "transition للانتقال السلس، @keyframes للحركات، backdrop-filter للزجاج، و @media للهواتف.",
        dr: "transition كيعطي حركة ناعمة، @keyframes للأنيميشن، و @media للتليفونات.",
      },
      detailed: "Stick to animating transform and opacity for smooth 60fps performance without causing browser layout reflows.",
      practical: "Futuristic Neon Black UIs pair dark blurred glass cards with soft glow transitions on hover.",
      code: `.glass-btn {\n  background: rgba(0, 212, 255, 0.16);\n  backdrop-filter: blur(14px);\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.glass-btn:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 26px rgba(0, 212, 255, 0.4);\n}\n@media (max-width: 768px) {\n  .glass-btn { width: 100%; }\n}`,
      expected: "Frosted translucent button that lifts with a neon glow on hover and becomes full-width on mobile.",
      mistakes: ["Animating width/left instead of transform", "Forgetting responsive breakpoints"],
      notes: ["Always test your layouts on narrow 375px phone viewports."],
      quiz: { q: "Which CSS rule creates custom multi-step animations?", options: ["@keyframes", "@media", "@animate", "@steps"], answer: 0 },
    },

    // JAVASCRIPT
    {
      id: "js-1", course: "javascript", level: "beginner", xp: 15,
      title: { en: "Variables, Data Types, Conditions & Loops", fr: "Variables, types, conditions et boucles", ar: "المتغيرات والأنواع والشروط والحلقات", dr: "المتغيرات، الشروط واللوبات" },
      objectives: ["Use const and let cleanly with template literals", "Compare strictly using === and !==", "Control flow with if/else and for...of loops"],
      simple: {
        en: "Use const by default, let when values change, === for exact comparisons, and loops to process lists automatically.",
        fr: "const par défaut, let si modifiable, === pour comparer strictement.",
        ar: "استخدم const للثوابت و let للمتغيرات و === للمقارنة الدقيقة.",
        dr: "استعمل const للحاجة الثابتة، let للي كتبدل، و === للمقارنة الصحيحة.",
      },
      detailed: "Unlike == which coerces types ('5' == 5 is true), === checks both value and data type ('5' === 5 is false), preventing hidden bugs.",
      practical: "Calculating XP, checking pass/fail exam scores, and rendering lists all depend on these fundamentals.",
      code: `const student = "Youssef";\nlet xp = 80;\nxp += 40;\nconst status = xp >= 100 ? "Level 2 Unlocked!" : "Keep Going";\nconsole.log(\`\${student}: \${xp} XP -> \${status}\`);`,
      expected: "Youssef: 120 XP -> Level 2 Unlocked!",
      mistakes: ["Using = instead of ===", "Reassigning a const variable"],
      notes: ["Template literals use backticks (`...`) and ${expression}."],
      quiz: { q: "What does '10' === 10 evaluate to in JavaScript?", options: ["true", "false", "10", "undefined"], answer: 1 },
    },
    {
      id: "js-2", course: "javascript", level: "intermediate", xp: 25,
      title: { en: "Functions, Arrays, Objects & map/filter/reduce", fr: "Fonctions, tableaux, objets et map/filter/reduce", ar: "الدوال والمصفوفات والكائنات و map/filter", dr: "الفونكسيونات، Arrays، Objects و map/filter" },
      objectives: ["Write reusable regular and ES6 arrow functions", "Transform and filter arrays cleanly without mutating originals", "Destructure objects and arrays"],
      simple: {
        en: "Functions package logic; .filter() selects matching items; .map() transforms every item; .reduce() combines items into a single total.",
        fr: ".filter() sélectionne, .map() transforme, .reduce() agrège une liste.",
        ar: ".filter() للتصفية، .map() للتحويل، و .reduce() لحساب المجموع.",
        dr: ".filter() كيصفّي الليستا، .map() كيبدل العناصر، و .reduce() كيجمعهم.",
      },
      detailed: "Non-mutating array methods make state management predictable and easy to debug.",
      practical: "Filtering courses by difficulty and computing total earned XP use filter and reduce.",
      code: `const courses = [\n  { name: "HTML", xp: 60 },\n  { name: "CSS", xp: 80 },\n  { name: "JS", xp: 120 }\n];\nconst total = courses.reduce((acc, c) => acc + c.xp, 0);\nconst names = courses.filter(c => c.xp >= 80).map(c => c.name);\nconsole.log("Names:", names.join(", "), "| Total:", total);`,
      expected: "Names: CSS, JS | Total: 260",
      mistakes: ["Forgetting return inside curly-brace arrow functions", "Omitting initial value 0 in reduce"],
      notes: ["Destructuring: const { name, xp } = courses[0];"],
      quiz: { q: "Which method creates a new array containing only items passing a test?", options: [".filter()", ".push()", ".splice()", ".forEach()"], answer: 0 },
    },
    {
      id: "js-3", course: "javascript", level: "advanced", xp: 30,
      title: { en: "DOM Events, LocalStorage, JSON & Async Fetch API", fr: "DOM, LocalStorage, JSON et Fetch API Async", ar: "أحداث DOM والتخزين المحلي و JSON و Fetch", dr: "DOM، LocalStorage، JSON و Fetch API" },
      objectives: ["Manipulate DOM safely with querySelector, addEventListener, and textContent", "Persist application data using localStorage + JSON", "Fetch external APIs using async/await with try/catch error handling"],
      simple: {
        en: "DOM events make pages respond instantly, localStorage saves student progress across reloads via JSON, and async/await fetches remote data cleanly.",
        fr: "Le DOM gère l'interactivité, localStorage + JSON sauvegardent les données, et async/await appelle les APIs.",
        ar: "DOM للتفاعل، localStorage و JSON لحفظ البيانات، و async/await للاتصال بالخوادم.",
        dr: "DOM للتفاعل، localStorage و JSON للحفظ فالمتصفح، و async/await لجلب البيانات من API.",
      },
      detailed: "Always prefer textContent (or escaped HTML) when displaying user input to prevent XSS attacks. Always wrap JSON.parse and fetch inside try/catch.",
      practical: "This entire standalone platform persists your XP, language, and badges via localStorage + JSON!",
      code: `const profile = { user: "Youssef", level: 4 };\nconst json = JSON.stringify(profile);\nconst restored = JSON.parse(json);\nconsole.log("Restored:", restored.user, "Level", restored.level);`,
      expected: "Restored: Youssef Level 4",
      mistakes: ["Saving objects in localStorage without JSON.stringify", "Injecting untrusted user text into innerHTML"],
      notes: ["Check if (!response.ok) before calling await response.json()."],
      quiz: { q: "Which method serializes a JS object into a JSON string?", options: ["JSON.parse()", "JSON.stringify()", "JSON.save()", "Object.toText()"], answer: 1 },
    },

    // PYTHON
    {
      id: "py-1", course: "python", level: "beginner", xp: 15,
      title: { en: "Python Basics: Variables, Strings, Math & Conditions", fr: "Bases Python : variables, chaînes et conditions", ar: "أساسيات بايثون: المتغيرات والنصوص والشروط", dr: "أساسيات بايثون: المتغيرات والنصوص والشروط" },
      objectives: ["Print formatted output with f-strings", "Work with int, float, str, and bool", "Write indented if / elif / else logic"],
      simple: {
        en: "Python syntax is crisp and beginner-friendly: no semicolons, use colons (:) and 4 spaces for blocks, and f-strings for clean text formatting.",
        fr: "Python utilise les deux-points (:), l'indentation de 4 espaces et les f-strings.",
        ar: "بايثون واضحة وسهلة: تستخدم النقطتين (:) والمسافات البادئة و f-strings.",
        dr: "بايثون ساهلة بزاف: كتستعمل النقطتين (:) و 4 سباسيات و f-string.",
      },
      detailed: "Use snake_case variable names (total_xp, student_name). Remember // performs integer floor division while / always produces a float.",
      practical: "Python is the #1 language for AI, automation, data analysis, and backend APIs.",
      code: `name = "Youssef"\nscore = 92\ngrade = "A+" if score >= 90 else "Pass"\nprint(f"Student: {name} | Score: {score} | Grade: {grade}")`,
      expected: "Student: Youssef | Score: 92 | Grade: A+",
      mistakes: ["Forgetting the colon : after if/elif/else", "Mixing tabs and spaces"],
      notes: ["You can run real Python directly inside this academy's Code Playground via Pyodide!"],
      quiz: { q: "What does f'Hi {name}' represent in Python?", options: ["A function", "An f-string (formatted string)", "A float", "A file path"], answer: 1 },
    },
    {
      id: "py-2", course: "python", level: "intermediate", xp: 25,
      title: { en: "Loops, Functions, Lists, Dictionaries & OOP", fr: "Boucles, fonctions, listes, dictionnaires et POO", ar: "الحلقات والدوال والقوائم والقواميس و OOP", dr: "اللوپات، الفونكسيونات، الليستات و OOP" },
      objectives: ["Iterate cleanly with for and range()", "Define reusable functions with def and return", "Model real-world entities using classes and try/except"],
      simple: {
        en: "Use def to define functions, lists [] and dicts {} to organize data, and classes with __init__ to structure larger Python programs.",
        fr: "def pour les fonctions, [] et {} pour les données, class et __init__ pour la POO.",
        ar: "def للدوال، القوائم [] والقواميس {} للبيانات، والأصناف class للبرمجة الكائنية.",
        dr: "def للدوال، [] و {} للبيانات، و class للبرمجة الكائنية.",
      },
      detailed: "Always use dict.get('key', default) to prevent KeyError crashes and wrap risky operations in specific try/except blocks.",
      practical: "Backend web servers, CLI tools, and student management apps use Python classes and dictionaries.",
      code: `class Learner:\n    def __init__(self, name, xp=0):\n        self.name = name\n        self.xp = xp\n    def reward(self, pts):\n        self.xp += pts\n        return f"{self.name}: {self.xp} XP"\n\nl = Learner("Salma", 100)\nprint(l.reward(50))`,
      expected: "Salma: 150 XP",
      mistakes: ["Forgetting self as the first parameter of class methods", "Expecting range(5) to include 5"],
      notes: ["List comprehension: [x * 2 for x in range(1, 5)] produces [2, 4, 6, 8]."],
      quiz: { q: "Which keyword defines a function in Python?", options: ["func", "def", "function", "lambda_def"], answer: 1 },
    },

    // WEB DEV
    {
      id: "web-1", course: "webdev", level: "professional", xp: 35,
      title: { en: "Full-Stack Architecture, Security & Free Online Deployment", fr: "Architecture Full-Stack, sécurité et déploiement", ar: "هندسة الويب المتكاملة والأمان والنشر المجاني", dr: "بناء موقع كامل، الأمان، والنشر أونلاين" },
      objectives: ["Combine HTML5 + CSS3 + JS cleanly without spaghetti code", "Apply frontend security: sanitize HTML, sandbox iframes, never expose API secrets", "Deploy live for free on GitHub Pages, Netlify, or Vercel"],
      simple: {
        en: "Professional web apps separate structure (HTML), presentation (CSS), and logic (JS), protect users from XSS, and keep backend secrets strictly on the server.",
        fr: "Séparez HTML/CSS/JS, protégez contre XSS, gardez vos clés API côté serveur et déployez sur Netlify/Vercel.",
        ar: "افصل HTML و CSS و JS، احمِ المستخدمين من XSS، واحفظ المفاتيح السرية في الخادم فقط.",
        dr: "فرّق HTML و CSS و JS، حمي الموقع من XSS، ماتحطش API keys فالواجهة، ونشر موقعك ف Netlify ولا GitHub Pages.",
      },
      detailed: "Deployment takes 60 seconds: drag your folder (index.html, style.css, script.js) into Netlify Drop or push to GitHub and enable GitHub Pages!",
      practical: "You can deploy this exact 3-file academy online right now with zero server configuration.",
      code: `// Production Security Checklist\nconst rules = [\n  "1. Escape user text before DOM rendering (anti-XSS)",\n  "2. Sandbox untrusted code previews inside <iframe sandbox>",\n  "3. Keep secret API keys in server .env variables only",\n  "4. Deploy via HTTPS (Netlify / Vercel / GitHub Pages)"\n];\nrules.forEach(r => console.log(r));`,
      expected: "Prints all 4 essential production web security rules.",
      mistakes: ["Hardcoding OpenAI or database secrets in client-side JS", "Forgetting responsive testing on mobile"],
      notes: ["Start shipping projects early — every live URL strengthens your portfolio!"],
      quiz: { q: "Where must private API keys ALWAYS be kept?", options: ["Inside script.js", "On a secure backend server (.env)", "In localStorage", "In CSS comments"], answer: 1 },
    },
  ];

  const EXERCISES = [
    {
      id: "ex-html-1", course: "html", level: "beginner", xp: 20, language: "html",
      title: { en: "Create an <h1> Heading", fr: "Créer un titre <h1>", ar: "إنشاء عنوان <h1>", dr: "صايب عنوان <h1>" },
      instructions: {
        en: "Write an HTML <h1> element containing the text 'Hello'. (Try writing <h2>Hello</h2> to test the smart error explanation!)",
        fr: "Écrivez un élément <h1> contenant le texte 'Hello'.",
        ar: "اكتب وسم <h1> يحتوي على النص 'Hello'.",
        dr: "كتب تاغ <h1> فيه كلمة 'Hello'. (إلا درتي <h2> المحرك غيقول ليك شنو الخطأ!)",
      },
      starter: "<!-- Write an h1 element containing Hello -->\n",
      validator: {
        type: "html",
        requiredElements: [{ tag: "h1", textIncludes: "Hello" }],
        forbiddenElements: [{ tag: "h2", reason: "You used <h2> instead of <h1>." }],
      },
      hints: ["Use opening tag <h1> and closing tag </h1>.", "Exact solution: <h1>Hello</h1>"],
      solution: "<h1>Hello</h1>",
    },
    {
      id: "ex-html-2", course: "html", level: "beginner", xp: 25, language: "html",
      title: { en: "Accessible Link & Image", fr: "Lien et image avec alt", ar: "رابط وصورة مع alt", dr: "رابط وتصويرة ب alt" },
      instructions: {
        en: "Create an <a> link to 'https://youssefacademy.com' with text 'Academy' AND an <img> with a non-empty alt attribute.",
        fr: "Créez un lien <a> vers https://youssefacademy.com et une balise <img> avec alt.",
        ar: "أنشئ رابطاً <a> لـ https://youssefacademy.com بنص 'Academy' وصورة <img> تحتوي على alt.",
        dr: "دير رابط <a> لـ https://youssefacademy.com فيه كلمة 'Academy' وتصويرة <img> فيها alt.",
      },
      starter: "<div>\n  <!-- Add <a> and <img> here -->\n</div>",
      validator: {
        type: "html",
        requiredElements: [
          { tag: "a", attr: "href", attrIncludes: "youssefacademy.com", textIncludes: "Academy" },
          { tag: "img", attr: "alt", nonEmptyAttr: true },
        ],
      },
      hints: ["<a href=\"https://youssefacademy.com\">Academy</a>", "<img src=\"photo.jpg\" alt=\"Academy preview\" />"],
      solution: `<a href="https://youssefacademy.com">Academy</a>\n<img src="https://picsum.photos/200" alt="Academy preview" />`,
    },
    {
      id: "ex-css-1", course: "css", level: "beginner", xp: 25, language: "css",
      title: { en: "Flexbox Center Container", fr: "Centrage parfait Flexbox", ar: "توسيط مثالي بـ Flexbox", dr: "توسيط العناصر ب Flexbox" },
      instructions: {
        en: "Write a .center-box CSS rule using display: flex, justify-content: center, and align-items: center.",
        fr: "Écrivez .center-box avec display: flex, justify-content: center et align-items: center.",
        ar: "اكتب قاعدة .center-box تحتوي على display: flex و justify-content: center و align-items: center.",
        dr: "كتب كلاس .center-box فيه display: flex و justify-content: center و align-items: center.",
      },
      starter: ".center-box {\n  min-height: 100vh;\n}",
      validator: {
        type: "css",
        rules: [{
          selector: ".center-box",
          propValues: [
            { prop: "display", includes: "flex" },
            { prop: "justify-content", includes: "center" },
            { prop: "align-items", includes: "center" },
          ],
        }],
      },
      hints: ["Add display: flex;", "Add justify-content: center; and align-items: center;"],
      solution: `.center-box {\n  min-height: 100vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
    },
    {
      id: "ex-js-1", course: "javascript", level: "beginner", xp: 25, language: "javascript",
      title: { en: "Write add(a, b) Function", fr: "Écrire la fonction add(a, b)", ar: "اكتب دالة الجمع add(a, b)", dr: "كتب فونكسيون add(a, b)" },
      instructions: {
        en: "Define function add(a, b) returning a + b, then log add(10, 5) so the console prints 15.",
        fr: "Définissez add(a, b) qui retourne a + b, puis affichez add(10, 5) (15).",
        ar: "عرّف دالة add(a, b) تعيد a + b ثم اطبع add(10, 5) لتظهر 15.",
        dr: "صايب فونكسيون add(a, b) كترد a + b وطبع add(10, 5) باش تخرج 15.",
      },
      starter: "// Define add(a, b) and log add(10, 5)\n",
      validator: {
        type: "javascript",
        mustContain: ["add", "return"],
        expectedOutput: ["15"],
        testExpression: "typeof add === 'function' && add(2, 3) === 5 && add(-1, 4) === 3",
      },
      hints: ["function add(a, b) { return a + b; }", "console.log(add(10, 5));"],
      solution: `function add(a, b) {\n  return a + b;\n}\nconsole.log(add(10, 5));`,
    },
    {
      id: "ex-js-2", course: "javascript", level: "intermediate", xp: 30, language: "javascript",
      title: { en: "Filter Even Numbers & Sum", fr: "Filtrer les pairs et additionner", ar: "تصفية الأرقام الزوجية وجمعها", dr: "صفّي الأرقام الزوجية وجمعهم" },
      instructions: {
        en: "Use .filter() on [1, 2, 3, 4, 5, 6] to keep even numbers, sum them, and console.log 12.",
        fr: "Filtrez les nombres pairs de [1,2,3,4,5,6] avec .filter() et affichez leur somme (12).",
        ar: "استخدم .filter() على [1,2,3,4,5,6] لاستخراج الأرقام الزوجية وطباعة مجموعها (12).",
        dr: "استعمل .filter() على [1,2,3,4,5,6] باش تجبد الأرقام الزوجية وطبع المجموع (12).",
      },
      starter: "const nums = [1, 2, 3, 4, 5, 6];\n",
      validator: { type: "javascript", mustContain: ["filter"], expectedOutput: ["12"] },
      hints: ["nums.filter(n => n % 2 === 0)", ".reduce((a, b) => a + b, 0)"],
      solution: `const nums = [1, 2, 3, 4, 5, 6];\nconst sum = nums.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);\nconsole.log(sum);`,
    },
    {
      id: "ex-py-1", course: "python", level: "beginner", xp: 30, language: "python",
      title: { en: "Python Multiply Function", fr: "Fonction Python multiply", ar: "دالة الضرب في بايثون", dr: "فونكسيون الضرب ف بايثون" },
      instructions: {
        en: "Define multiply(a, b) returning a * b, then print(multiply(6, 7)) to output 42.",
        fr: "Définissez multiply(a, b) et affichez multiply(6, 7) (42).",
        ar: "عرّف دالة multiply(a, b) تعيد a * b ثم اطبع multiply(6, 7) لتظهر 42.",
        dr: "عرّف دالة multiply(a, b) ف بايثون وطبع multiply(6, 7) باش تخرج 42.",
      },
      starter: "# Define multiply(a, b) and print multiply(6, 7)\n",
      validator: { type: "python", mustContain: ["def multiply", "return", "print"], expectedOutput: ["42"] },
      hints: ["def multiply(a, b):\n    return a * b", "print(multiply(6, 7))"],
      solution: `def multiply(a, b):\n    return a * b\n\nprint(multiply(6, 7))`,
    },
  ];

  const PROJECTS = [
    {
      id: "proj-profile", course: "html", difficulty: "beginner", xp: 80, language: "html",
      title: { en: "Personal Developer Profile", fr: "Page de profil développeur", ar: "صفحة بروفايل مطور", dr: "صفحة پروفايل مطوّر" },
      desc: { en: "Build a semantic HTML5 personal card with bio, avatar, skills list, and links.", fr: "Créez une carte de profil HTML5 avec bio, photo, compétences et liens.", ar: "ابنِ صفحة بروفايل شخصية متكاملة بـ HTML5.", dr: "صايب صفحة پروفايل ديالك ب HTML5." },
      skills: ["HTML5", "Headings", "Images", "Lists", "Links"],
      instructions: "Include <h1>, <img> with alt, <ul> with at least 3 <li> items, and an <a> link.",
      tests: [
        { label: "Contains <h1> heading", check: (c) => /<h1[\s>]/i.test(c) },
        { label: "Contains <img> with alt", check: (c) => /<img[^>]+alt=["'][^"']+["']/i.test(c) },
        { label: "Contains <ul> with 3+ <li> items", check: (c) => /<ul[\s>]/i.test(c) && (c.match(/<li[\s>]/gi) || []).length >= 3 },
        { label: "Contains link <a>", check: (c) => /<a[^>]+href=/i.test(c) },
      ],
      starter: `<!DOCTYPE html>\n<html>\n<head>\n  <style>body{background:#080816;color:#fff;font-family:sans-serif;padding:28px}.card{max-width:480px;margin:auto;background:#111128;padding:24px;border-radius:16px;border:1px solid #00d4ff44}a{color:#00d4ff}</style>\n</head>\n<body>\n  <main class="card">\n    <!-- Build your profile here -->\n  </main>\n</body>\n</html>`,
      solution: `<!DOCTYPE html>\n<html>\n<head>\n  <style>body{background:#080816;color:#fff;font-family:sans-serif;padding:28px}.card{max-width:480px;margin:auto;background:#111128;padding:28px;border-radius:16px;border:1px solid #00d4ff55}img{border-radius:50%;border:3px solid #00d4ff}h1{color:#00d4ff}a{color:#00ffd5;font-weight:bold}</style>\n</head>\n<body>\n  <main class="card">\n    <img src="https://picsum.photos/96" alt="Youssef portrait" width="96" height="96" />\n    <h1>Youssef El Amrani</h1>\n    <p>Web developer building futuristic learning platforms.</p>\n    <ul><li>HTML5 & SEO</li><li>CSS3 Flexbox & Grid</li><li>JavaScript & Python</li></ul>\n    <p><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub Profile</a></p>\n  </main>\n</body>\n</html>`,
    },
    {
      id: "proj-login", course: "css", difficulty: "intermediate", xp: 100, language: "html",
      title: { en: "Neon Glassmorphism Login Page", fr: "Page Login Glassmorphisme", ar: "صفحة تسجيل دخول نيون زجاجية", dr: "صفحة Login ديزاين نيون" },
      desc: { en: "Center a frosted glass login form with glowing inputs and gradient button.", fr: "Créez une carte de connexion néon centrée avec effet verre.", ar: "صمم صفحة تسجيل دخول عصرية بتأثير الزجاج.", dr: "صايب صفحة Login زجاجية بديزاين عصري." },
      skills: ["Flexbox", "Glassmorphism", "Gradients", "Forms"],
      instructions: "Use Flexbox centering, rgba/backdrop-filter glass card, email & password inputs, and a submit button.",
      tests: [
        { label: "Uses display: flex", check: (c) => /display\s*:\s*flex/i.test(c) },
        { label: "Uses glassmorphism styling", check: (c) => /backdrop-filter|rgba\(/i.test(c) },
        { label: "Has email & password inputs", check: (c) => /type=["']email["']/i.test(c) && /type=["']password["']/i.test(c) },
        { label: "Has submit button", check: (c) => /<button/i.test(c) },
      ],
      starter: `<!DOCTYPE html>\n<html>\n<head>\n  <style>body{margin:0;min-height:100vh;background:#05050a;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center}</style>\n</head>\n<body>\n  <form>\n    <h2>Sign In</h2>\n    <input type="email" placeholder="Email" required />\n    <input type="password" placeholder="Password" required />\n    <button type="submit">Login</button>\n  </form>\n</body>\n</html>`,
      solution: `<!DOCTYPE html>\n<html>\n<head>\n  <style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(circle at top,#121238,#05050a);color:#fff;font-family:system-ui;display:flex;align-items:center;justify-content:center}.card{width:330px;padding:30px;border-radius:18px;background:rgba(15,15,35,.74);backdrop-filter:blur(16px);border:1px solid rgba(0,212,255,.35)}h2{margin:0 0 18px;text-align:center;color:#00d4ff}input{width:100%;padding:11px;margin-bottom:12px;border-radius:10px;border:1px solid #26264a;background:#080814;color:#fff}button{width:100%;padding:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#00d4ff,#b24bff);color:#05050a;font-weight:800;cursor:pointer}</style>\n</head>\n<body>\n  <form class="card" onsubmit="event.preventDefault();alert('Signed in!');">\n    <h2>Youssef Academy</h2>\n    <input type="email" placeholder="student@academy.com" required />\n    <input type="password" placeholder="Password" required minlength="6" />\n    <button type="submit">Sign In</button>\n  </form>\n</body>\n</html>`,
    },
    {
      id: "proj-calc", course: "javascript", difficulty: "intermediate", xp: 120, language: "html",
      title: { en: "Interactive Neon Calculator", fr: "Calculatrice interactive néon", ar: "آلة حاسبة تفاعلية نيون", dr: "كالكولاتريس تفاعلية" },
      desc: { en: "Working CSS Grid + JavaScript calculator with live display and clear button.", fr: "Calculatrice fonctionnelle avec CSS Grid et JavaScript.", ar: "آلة حاسبة عملية باستخدام CSS Grid و JavaScript.", dr: "كالكولاتريس خدامة مزيان ب CSS Grid و JS." },
      skills: ["CSS Grid", "DOM", "Functions", "Events"],
      instructions: "Include #display, CSS Grid keypad, number/operator buttons, Clear, and Equals.",
      tests: [
        { label: "Has #display element", check: (c) => /id=["']display["']/i.test(c) },
        { label: "Uses CSS Grid", check: (c) => /display\s*:\s*grid/i.test(c) },
        { label: "Contains JavaScript functions", check: (c) => /function/i.test(c) },
      ],
      starter: `<!DOCTYPE html>\n<html>\n<body style="background:#05050a;color:#fff;font-family:sans-serif;padding:24px">\n  <div id="display">0</div>\n  <div style="display:grid;grid-template-columns:repeat(4,56px);gap:8px;margin-top:10px">\n    <button onclick="press('7')">7</button><button onclick="press('+')">+</button><button onclick="press('3')">3</button><button onclick="calc()">=</button>\n  </div>\n  <script>function press(v){} function calc(){}<\/script>\n</body>\n</html>`,
      solution: `<!DOCTYPE html>\n<html>\n<head>\n  <style>body{margin:0;min-height:100vh;background:#05050a;display:flex;align-items:center;justify-content:center;font-family:system-ui}.calc{background:#0f0f24;padding:18px;border-radius:16px;border:1px solid #00d4ff44;width:270px}#display{background:#060612;color:#00ffd5;padding:14px;border-radius:10px;font-size:1.7rem;text-align:right;margin-bottom:12px;font-family:monospace}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}button{padding:13px;border:none;border-radius:10px;background:#1a1a36;color:#fff;font-weight:700;font-size:1rem;cursor:pointer}button:hover{background:#00d4ff;color:#05050a}.eq{background:linear-gradient(135deg,#00d4ff,#b24bff);color:#05050a;grid-column:span 2}</style>\n</head>\n<body>\n  <div class="calc">\n    <div id="display">0</div>\n    <div class="keys">\n      <button onclick="clr()">C</button><button onclick="press('/')">/</button><button onclick="press('*')">*</button><button onclick="press('-')">-</button>\n      <button onclick="press('7')">7</button><button onclick="press('8')">8</button><button onclick="press('9')">9</button><button onclick="press('+')">+</button>\n      <button onclick="press('4')">4</button><button onclick="press('5')">5</button><button onclick="press('6')">6</button><button onclick="press('.')">.</button>\n      <button onclick="press('1')">1</button><button onclick="press('2')">2</button><button onclick="press('3')">3</button><button onclick="press('0')">0</button>\n      <button onclick="calc()" class="eq">=</button>\n    </div>\n  </div>\n  <script>let expr="";const out=document.getElementById("display");function press(v){expr+=v;out.textContent=expr}function clr(){expr="";out.textContent="0"}function calc(){try{if(!/^[0-9+\\-*/.() ]+$/.test(expr))throw 0;expr=String(Function('"use strict";return('+expr+')')());out.textContent=expr}catch{out.textContent="Error";expr=""}}<\/script>\n</body>\n</html>`,
    },
    {
      id: "proj-py-pass", course: "python", difficulty: "beginner", xp: 100, language: "python",
      title: { en: "Python Password Generator", fr: "Générateur de mots de passe Python", ar: "مولّد كلمات مرور ببايثون", dr: "مولد كلمات السر ب بايثون" },
      desc: { en: "Generate strong random passwords using Python's random and string modules.", fr: "Générez des mots de passe aléatoires sécurisés en Python.", ar: "أنشئ كلمات مرور عشوائية قوية ببايثون.", dr: "صايب برنامج كيولّد كلمات سر قوية ب بايثون." },
      skills: ["Python Modules", "Functions", "Strings", "Loops"],
      instructions: "Import random & string, define generate_password(length=14), and print 3 passwords.",
      tests: [
        { label: "Imports random", check: (c) => /import\s+random/.test(c) },
        { label: "Defines generate_password", check: (c) => /def\s+generate_password/.test(c) },
        { label: "Prints output", check: (c) => /print\(/.test(c) },
      ],
      starter: `import random\nimport string\n\ndef generate_password(length=14):\n    pass\n\nprint(generate_password())`,
      solution: `import random\nimport string\n\ndef generate_password(length=14):\n    chars = string.ascii_letters + string.digits + "!@#$%^&*"\n    return "".join(random.choice(chars) for _ in range(length))\n\nfor i in range(1, 4):\n    print(f"Password {i}: {generate_password(14)}")`,
    },
  ];

  const QUESTION_BANK = [
    { course: "html", q: "What does HTML stand for?", options: ["HyperText Markup Language", "High Tech Modern Language", "HyperTool Management Language", "Home Tool Markup Language"], answer: 0, exp: "HTML = HyperText Markup Language." },
    { course: "html", q: "Which tag creates the largest main heading?", options: ["<h6>", "<h1>", "<heading>", "<title>"], answer: 1, exp: "<h1> is the primary top-level heading." },
    { course: "html", q: "True or False: HTML is a programming language.", options: ["True", "False"], answer: 1, exp: "HTML is a markup language for structuring documents." },
    { course: "html", q: "Which attribute provides alternative text for an image?", options: ["src", "href", "alt", "rel"], answer: 2, exp: "alt describes images for accessibility and SEO." },
    { course: "html", q: "Which element is semantic for an independent article?", options: ["<div>", "<span>", "<article>", "<b>"], answer: 2, exp: "<article> marks self-contained content." },
    { course: "html", q: "True or False: <img> requires a closing </img> tag.", options: ["True", "False"], answer: 1, exp: "<img> is a void element with no closing tag." },
    { course: "html", q: "Which tag creates an unordered bullet list?", options: ["<ol>", "<ul>", "<dl>", "<list>"], answer: 1, exp: "<ul> creates a bulleted list; <ol> is numbered." },
    { course: "html", q: "Where should <meta charset='UTF-8'> go?", options: ["Inside <body>", "Inside <footer>", "Inside <head>", "After </html>"], answer: 2, exp: "Metadata belongs inside <head>." },
    { course: "css", q: "Which CSS property changes foreground text color?", options: ["font-color", "text-color", "color", "ink"], answer: 2, exp: "The color property sets text color." },
    { course: "css", q: "Which rule makes width include padding and border?", options: ["box-sizing: content-box", "box-sizing: border-box", "margin: auto", "display: box"], answer: 1, exp: "border-box keeps element sizing predictable." },
    { course: "css", q: "Which Flexbox property aligns items on the main axis?", options: ["align-items", "justify-content", "flex-wrap", "order"], answer: 1, exp: "justify-content controls main-axis alignment." },
    { course: "css", q: "True or False: CSS Grid controls rows and columns simultaneously.", options: ["True", "False"], answer: 0, exp: "CSS Grid is a 2D layout engine." },
    { course: "css", q: "Which at-rule creates responsive screen breakpoints?", options: ["@responsive", "@screen", "@media", "@size"], answer: 2, exp: "@media queries apply rules by viewport size." },
    { course: "css", q: "Which selector targets id='hero'?", options: [".hero", "#hero", "*hero", "hero"], answer: 1, exp: "# targets IDs; . targets classes." },
    { course: "css", q: "Which property creates a frosted glass blur behind a card?", options: ["backdrop-filter: blur(16px)", "glass: on", "opacity-blur: 16px", "shadow-blur: 16px"], answer: 0, exp: "backdrop-filter: blur() creates glassmorphism." },
    { course: "javascript", q: "Which keyword declares a block-scoped constant?", options: ["var", "const", "fixed", "static"], answer: 1, exp: "const prevents reassignment inside its block scope." },
    { course: "javascript", q: "What is '5' === 5 in JavaScript?", options: ["true", "false", "NaN", "5"], answer: 1, exp: "=== checks both value and data type." },
    { course: "javascript", q: "Which method turns a JS object into a JSON string?", options: ["JSON.parse()", "JSON.stringify()", "JSON.text()", "Object.json()"], answer: 1, exp: "JSON.stringify() serializes objects." },
    { course: "javascript", q: "True or False: .map() modifies the original array in place.", options: ["True", "False"], answer: 1, exp: ".map() returns a brand-new array." },
    { course: "javascript", q: "Which DOM property safely sets plain text without XSS risk?", options: ["innerHTML", "textContent", "outerHTML", "document.write"], answer: 1, exp: "textContent never parses injected HTML scripts." },
    { course: "javascript", q: "Which keyword waits for a Promise inside an async function?", options: ["pause", "wait", "await", "hold"], answer: 2, exp: "await pauses until the Promise resolves." },
    { course: "javascript", q: "What does event.preventDefault() do on a form submit?", options: ["Deletes inputs", "Stops browser page reload", "Clears cookies", "Closes tab"], answer: 1, exp: "It stops default reload so JS can handle validation." },
    { course: "python", q: "How do you define a function in Python?", options: ["function f():", "def f():", "fn f():", "make f():"], answer: 1, exp: "Python functions use def." },
    { course: "python", q: "What numbers does range(5) generate?", options: ["1,2,3,4,5", "0,1,2,3,4", "0,1,2,3,4,5", "1,2,3,4"], answer: 1, exp: "range(5) produces 0 through 4." },
    { course: "python", q: "True or False: Python tuples are immutable.", options: ["True", "False"], answer: 0, exp: "Tuples cannot be changed after creation." },
    { course: "python", q: "Which Python structure maps keys to values?", options: ["list", "tuple", "dict", "set"], answer: 2, exp: "Dictionaries (dict) store key-value pairs." },
    { course: "python", q: "Which keyword catches exceptions in Python?", options: ["catch", "except", "rescue", "trap"], answer: 1, exp: "Python uses try / except." },
    { course: "webdev", q: "Where should secret API keys be stored?", options: ["Frontend JS", "Server-side environment variables (.env)", "CSS variables", "localStorage"], answer: 1, exp: "Never expose secrets in browser bundles." },
    { course: "webdev", q: "Why should user-generated content be sanitized?", options: ["Faster fonts", "Prevent XSS security attacks", "Bigger buttons", "Compress CSS"], answer: 1, exp: "Sanitization blocks Cross-Site Scripting." },
    { course: "webdev", q: "True or False: Responsive sites need the viewport meta tag.", options: ["True", "False"], answer: 0, exp: "Mobile browsers rely on meta viewport for proper scaling." },
  ];

  const EXAMS = [
    { id: "exam-10", count: 10, timeLimit: 480, xp: 120, level: "beginner", title: { en: "10-Question HTML & CSS Exam", fr: "Examen 10 Questions HTML & CSS", ar: "امتحان 10 أسئلة HTML و CSS", dr: "امتحان 10 أسئلة HTML و CSS" }, questions: QUESTION_BANK.slice(0, 10) },
    { id: "exam-20", count: 20, timeLimit: 900, xp: 250, level: "intermediate", title: { en: "20-Question Frontend Exam", fr: "Examen 20 Questions Frontend", ar: "امتحان 20 سؤال Frontend", dr: "امتحان 20 سؤال Frontend" }, questions: QUESTION_BANK.slice(0, 20) },
    { id: "exam-30", count: 30, timeLimit: 1500, xp: 400, level: "professional", title: { en: "30-Question Full-Stack Master Exam", fr: "Grand Examen 30 Questions Full-Stack", ar: "الامتحان الشامل 30 سؤال Full-Stack", dr: "الامتحان الكبير 30 سؤال Full-Stack" }, questions: QUESTION_BANK.slice(0, 30) },
  ];

  const ACHIEVEMENTS = [
    { slug: "first_lesson", icon: "📖", title: { en: "First Lesson", fr: "Première Leçon", ar: "أول درس", dr: "أول درس" }, desc: "Complete 1 lesson" },
    { slug: "html_master", icon: "📄", title: { en: "HTML Master", fr: "Maître HTML", ar: "خبير HTML", dr: "مايسترو HTML" }, desc: "Finish all HTML lessons" },
    { slug: "css_designer", icon: "🎨", title: { en: "CSS Designer", fr: "Designer CSS", ar: "مصمم CSS", dr: "مصمم CSS" }, desc: "Finish all CSS lessons" },
    { slug: "js_dev", icon: "⚡", title: { en: "JS Developer", fr: "Développeur JS", ar: "مطور JS", dr: "مطور JS" }, desc: "Finish all JS lessons" },
    { slug: "py_starter", icon: "🐍", title: { en: "Python Beginner", fr: "Débutant Python", ar: "مبتدئ بايثون", dr: "مبتدئ بايثون" }, desc: "Finish a Python lesson" },
    { slug: "first_ex", icon: "✅", title: { en: "Auto-Graded Pro", fr: "Premier Exercice", ar: "أول تمرين", dr: "أول تمرين" }, desc: "Pass 1 exercise" },
    { slug: "first_proj", icon: "🚀", title: { en: "Project Builder", fr: "Créateur Projet", ar: "باني المشاريع", dr: "باني المشاريع" }, desc: "Complete 1 project" },
    { slug: "exam_pass", icon: "🎓", title: { en: "Certified", fr: "Certifié", ar: "حاصل على شهادة", dr: "معتمد" }, desc: "Pass an exam (70%+)" },
    { slug: "streak_3", icon: "🔥", title: { en: "3-Day Streak", fr: "Série 3 Jours", ar: "3 أيام متتالية", dr: "3 يام متابعين" }, desc: "3-day streak" },
    { slug: "xp_500", icon: "🏆", title: { en: "Coding Champion", fr: "Champion Code", ar: "بطل البرمجة", dr: "بطل البرمجة" }, desc: "Reach 500 XP" },
  ];

  const LEADERBOARD = [
    { name: "Yassine B.", country: "🇲🇦", xp: 2450, streak: 24, badges: 9 },
    { name: "Salma E.", country: "🇲🇦", xp: 2120, streak: 19, badges: 8 },
    { name: "Amine K.", country: "🇫🇷", xp: 1840, streak: 14, badges: 7 },
    { name: "Nour M.", country: "🇹🇳", xp: 1490, streak: 11, badges: 6 },
    { name: "Omar R.", country: "🇩🇿", xp: 1120, streak: 8, badges: 5 },
  ];

  // ===================================================================
  // 3. PERSISTENT STORAGE & GAMIFICATION ENGINE
  // ===================================================================
  const STORAGE_KEY = "ywa_ready_spa_v1";

  const defaultState = () => ({
    username: "Youssef Student",
    avatar: "🧑‍💻",
    joinedDate: new Date().toISOString(),
    language: "en",
    xp: 0,
    level: 1,
    streak: 1,
    lastActiveDate: new Date().toISOString().split("T")[0],
    dailyGoal: 60,
    completedLessons: [],
    completedExercises: [],
    completedProjects: [],
    examHistory: [],
    badges: [],
    favorites: [],
    recentLessons: [],
    dailyActivity: {},
    savedEditor: null,
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch {
      return defaultState();
    }
  }

  function saveState(s) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
  }

  function mutateState(fn) {
    const s = loadState();
    const today = new Date().toISOString().split("T")[0];
    if (s.lastActiveDate !== today) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      s.streak = s.lastActiveDate === y.toISOString().split("T")[0] ? s.streak + 1 : 1;
      s.lastActiveDate = today;
    }
    fn(s);
    s.level = Math.floor(s.xp / 100) + 1;

    const allDone = (c) => {
      const list = LESSONS.filter((l) => l.course === c);
      return list.length > 0 && list.every((l) => s.completedLessons.includes(l.id));
    };
    const checks = [
      ["first_lesson", s.completedLessons.length >= 1],
      ["html_master", allDone("html")],
      ["css_designer", allDone("css")],
      ["js_dev", allDone("javascript")],
      ["py_starter", s.completedLessons.some((id) => id.startsWith("py-"))],
      ["first_ex", s.completedExercises.length >= 1],
      ["first_proj", s.completedProjects.length >= 1],
      ["exam_pass", s.examHistory.some((e) => e.passed)],
      ["streak_3", s.streak >= 3],
      ["xp_500", s.xp >= 500],
    ];
    checks.forEach(([slug, ok]) => { if (ok && !s.badges.includes(slug)) s.badges.push(slug); });
    saveState(s);
    return s;
  }

  function awardXP(s, amount) {
    const today = new Date().toISOString().split("T")[0];
    s.xp += amount;
    s.dailyActivity[today] = (s.dailyActivity[today] || 0) + amount;
  }

  function getOverallPct(s) {
    const total = LESSONS.length + EXERCISES.length + PROJECTS.length;
    const done = s.completedLessons.length + s.completedExercises.length + s.completedProjects.length;
    return total ? Math.min(100, Math.round((done / total) * 100)) : 0;
  }

  function getWeekly(s) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const out = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const k = d.toISOString().split("T")[0];
      out.push({ day: days[(d.getDay() + 6) % 7], xp: s.dailyActivity[k] || 0 });
    }
    return out;
  }

  // ===================================================================
  // 4. UTILITIES (HTML ESCAPING, I18N, TOASTS, EDITOR LINE NUMBERS)
  // ===================================================================
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function dict() {
    const lang = loadState().language || "en";
    return I18N[lang] || I18N.en;
  }

  function tr(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const lang = loadState().language || "en";
    return obj[lang] || obj.en || "";
  }

  function toast(msg, type = "info") {
    const wrap = document.getElementById("ywa-toast-container");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function downloadText(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function syncLines(area, gutter) {
    if (!area || !gutter) return;
    const n = Math.max(1, area.value.split("\n").length);
    let html = "";
    for (let i = 1; i <= n; i++) html += i + "<br>";
    gutter.innerHTML = html;
    gutter.scrollTop = area.scrollTop;
  }

  function bindEditorArea(area, gutter) {
    const sync = () => syncLines(area, gutter);
    area.addEventListener("input", sync);
    area.addEventListener("scroll", () => { gutter.scrollTop = area.scrollTop; });
    area.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = area.selectionStart;
        const end = area.selectionEnd;
        area.value = area.value.slice(0, s) + "  " + area.value.slice(end);
        area.selectionStart = area.selectionEnd = s + 2;
        sync();
      }
    });
    sync();
  }

  // ===================================================================
  // 5. AUTOMATIC CORRECTION ENGINE (HTML / CSS / JS / PYTHON PYODIDE)
  // ===================================================================
  let pyodidePromise = null;

  function loadPyodideRuntime() {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise((resolve, reject) => {
      if (window.loadPyodide) {
        window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/" }).then(resolve, reject);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
      script.onload = () => window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/" }).then(resolve, reject);
      script.onerror = () => reject(new Error("Could not load Pyodide Python runtime (internet required on first run)."));
      document.head.appendChild(script);
    });
    return pyodidePromise;
  }

  async function runPython(code) {
    try {
      const py = await loadPyodideRuntime();
      py.runPython("import sys\nfrom io import StringIO\nsys.stdout = StringIO()\nsys.stderr = StringIO()");
      await py.runPythonAsync(code);
      const out = py.runPython("sys.stdout.getvalue()");
      const err = py.runPython("sys.stderr.getvalue()");
      return { logs: out ? out.trimEnd().split("\n") : [], error: err.trim() || null };
    } catch (e) {
      return { logs: [], error: e.message || String(e) };
    }
  }

  function runJSSandboxed(code, testExpression) {
    const logs = [];
    let error = null;
    let testPassed = null;
    const body = `
      "use strict";
      const window = undefined, document = undefined, fetch = undefined, localStorage = undefined;
      const console = {
        log: (...a) => __log(a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ')),
        error: (...a) => __log("ERROR: " + a.join(' '))
      };
      ${code}
      ${testExpression ? `; return Boolean(${testExpression});` : ""}
    `;
    try {
      const fn = new Function("__log", body);
      const r = fn((l) => logs.push(l));
      if (testExpression) testPassed = Boolean(r);
    } catch (e) {
      error = e.message;
    }
    return { logs, error, testPassed };
  }

  async function gradeExercise(ex, code) {
    const v = ex.validator;
    const mistakes = [];
    const passed = [];
    let score = 0;
    let maxScore = 0;
    let output = "";

    if (!code.trim()) {
      return { correct: false, score: 0, maxScore: 100, mistakes: ["Your code is empty."], passed: [], output: "" };
    }

    if (v.type === "html") {
      const doc = new DOMParser().parseFromString(code, "text/html");
      (v.forbiddenElements || []).forEach((f) => {
        if (doc.querySelector(f.tag)) mistakes.push(f.reason);
      });
      (v.requiredElements || []).forEach((req) => {
        maxScore += 25;
        const els = Array.from(doc.querySelectorAll(req.tag));
        if (!els.length) { mistakes.push(`Missing required <${req.tag}> element.`); return; }
        const ok = els.find((el) => {
          if (req.textIncludes && !el.textContent.toLowerCase().includes(req.textIncludes.toLowerCase())) return false;
          if (req.attr) {
            if (!el.hasAttribute(req.attr)) return false;
            const val = (el.getAttribute(req.attr) || "").trim();
            if (req.nonEmptyAttr && !val) return false;
            if (req.attrIncludes && !val.toLowerCase().includes(req.attrIncludes.toLowerCase())) return false;
          }
          return true;
        });
        if (ok) { score += 25; passed.push(`Valid <${req.tag}> verified`); }
        else mistakes.push(`Found <${req.tag}>, but required text or attribute is missing.`);
      });
    } else if (v.type === "css") {
      const o = (code.match(/\{/g) || []).length;
      const c = (code.match(/\}/g) || []).length;
      if (o !== c) mistakes.push(`Unbalanced braces: { = ${o}, } = ${c}`);
      (v.rules || []).forEach((rule) => {
        const escaped = rule.selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const m = code.match(new RegExp(escaped + "\\s*\\{([\\s\\S]*?)\\}", "i"));
        if (!m) { maxScore += 100; mistakes.push(`Missing selector rule "${rule.selector}".`); return; }
        const block = m[1];
        (rule.propValues || []).forEach((pv) => {
          maxScore += 25;
          const pm = block.match(new RegExp(`(^|[;\\s])${pv.prop}\\s*:\\s*([^;\\n}]+)`, "i"));
          if (pm && pm[2].toLowerCase().includes(pv.includes.toLowerCase())) {
            score += 25;
            passed.push(`${pv.prop}: ${pm[2].trim()} ✓`);
          } else {
            mistakes.push(`Expected "${pv.prop}: ${pv.includes};" inside "${rule.selector}".`);
          }
        });
      });
    } else if (v.type === "javascript") {
      const run = runJSSandboxed(code, v.testExpression);
      output = run.logs.join("\n");
      if (run.error) return { correct: false, score: 0, maxScore: 100, mistakes: [`Syntax/Runtime Error: ${run.error}`], passed: [], output };
      (v.mustContain || []).forEach((tok) => {
        maxScore += 20;
        if (code.includes(tok)) { score += 20; passed.push(`Uses "${tok}"`); }
        else mistakes.push(`Your code should use "${tok}".`);
      });
      (v.expectedOutput || []).forEach((exp) => {
        maxScore += 30;
        if (run.logs.some((l) => l.includes(exp))) { score += 30; passed.push(`Console printed "${exp}"`); }
        else mistakes.push(`Expected console output "${exp}", got "${output || "(empty)"}".`);
      });
      if (v.testExpression) {
        maxScore += 30;
        if (run.testPassed) { score += 30; passed.push("Unit tests passed!"); }
        else mistakes.push("Unit tests failed — check your return value.");
      }
    } else if (v.type === "python") {
      (v.mustContain || []).forEach((tok) => {
        maxScore += 20;
        if (code.includes(tok)) { score += 20; passed.push(`Contains "${tok}"`); }
        else mistakes.push(`Missing "${tok}" in Python code.`);
      });
      const run = await runPython(code);
      output = run.logs.join("\n");
      if (run.error) mistakes.push(`Python Error: ${run.error}`);
      else {
        (v.expectedOutput || []).forEach((exp) => {
          maxScore += 40;
          if (run.logs.some((l) => l.includes(exp))) { score += 40; passed.push(`Output matched "${exp}"`); }
          else mistakes.push(`Expected output "${exp}", got "${output || "(empty)"}".`);
        });
      }
    }

    const correct = maxScore > 0 && score === maxScore && mistakes.length === 0;
    return { correct, score, maxScore: maxScore || 100, mistakes, passed, output };
  }

  // ===================================================================
  // 6. ROUTER & VIEW STATE
  // ===================================================================
  const uiState = {
    page: "dashboard",
    lessonCourse: "all",
    lessonLevel: "all",
    lessonSearch: "",
    activeLessonId: LESSONS[0].id,
    exFilter: "all",
    activeExId: null,
    projFilter: "all",
    activeProjId: null,
    activeExamId: null,
    examTimer: null,
    editorTab: "html",
    editorFiles: null,
  };

  function navigate(page, opts = {}) {
    if (uiState.examTimer) { clearInterval(uiState.examTimer); uiState.examTimer = null; }
    uiState.activeExamId = null;
    uiState.page = page;
    Object.assign(uiState, opts);
    window.location.hash = page;
    closeMobileDrawer();
    renderApp();
    window.scrollTo(0, 0);
  }

  function closeMobileDrawer() {
    document.getElementById("ywa-sidebar")?.classList.remove("open");
    document.getElementById("ywa-overlay")?.classList.remove("open");
  }

  function renderSidebar() {
    const s = loadState();
    const rtl = s.language === "ar" || s.language === "dr";
    document.documentElement.lang = s.language;
    document.documentElement.dir = rtl ? "rtl" : "ltr";

    const t = dict();
    const nav = [
      ["dashboard", "🏠", t.nav.dashboard, `Lv ${s.level}`],
      ["courses", "🎓", t.nav.courses, "5"],
      ["lessons", "📚", t.nav.lessons, `${s.completedLessons.length}/${LESSONS.length}`],
      ["editor", "💻", t.nav.editor, ""],
      ["exercises", "✅", t.nav.exercises, `${s.completedExercises.length}/${EXERCISES.length}`],
      ["exams", "📝", t.nav.exams, ""],
      ["projects", "🚀", t.nav.projects, ""],
      ["profile", "🏆", t.nav.profile, ""],
      ["settings", "⚙️", t.nav.settings, ""],
    ];

    const langs = [
      ["en", "🇬🇧 EN"], ["fr", "🇫🇷 FR"],
      ["ar", "🇸🇦 عربي"], ["dr", "🇲🇦 دارجة"],
    ];
    const xpInLv = s.xp % 100;

    const sidebar = document.getElementById("ywa-sidebar");
    sidebar.innerHTML = `
      <div class="sidebar-header">
        <div class="brand" data-nav="dashboard">
          <div class="brand-mark">Y</div>
          <div>
            <div class="brand-title">YOUSSEF</div>
            <div class="brand-sub">WEB ACADEMY</div>
          </div>
        </div>
        <button class="mobile-close" id="ywa-close-menu" aria-label="Close">✕</button>
      </div>
      <nav class="sidebar-nav">
        ${nav.map(([id, icon, label, badge]) => `
          <button class="nav-link ${uiState.page === id ? "active" : ""}" data-nav="${id}">
            <span class="nav-icon">${icon}</span>
            <span>${esc(label)}</span>
            ${badge ? `<span class="nav-badge">${esc(badge)}</span>` : ""}
          </button>
        `).join("")}
      </nav>
      <div class="sidebar-section">
        <div class="xs dim" style="text-transform:uppercase;letter-spacing:.08em;">🌐 Language</div>
        <div class="lang-grid">
          ${langs.map(([code, label]) => `
            <button class="lang-btn ${s.language === code ? "active" : ""}" data-lang="${code}">${label}</button>
          `).join("")}
        </div>
      </div>
      <div class="sidebar-section">
        <div class="xp-mini-card">
          <div class="flex justify-between items-center xs mb-2">
            <span class="muted">Level ${s.level}</span>
            <strong style="color:var(--neon-blue);">${s.xp} XP</strong>
          </div>
          <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${xpInLv}%"></div></div>
          <div class="xs dim mt-2">${100 - xpInLv} XP → Lv ${s.level + 1}</div>
        </div>
      </div>
    `;

    sidebar.querySelectorAll("[data-nav]").forEach((b) => b.addEventListener("click", () => navigate(b.getAttribute("data-nav"))));
    sidebar.querySelectorAll("[data-lang]").forEach((b) => {
      b.addEventListener("click", () => {
        mutateState((st) => { st.language = b.getAttribute("data-lang"); });
        renderApp();
      });
    });
    document.getElementById("ywa-close-menu")?.addEventListener("click", closeMobileDrawer);
  }

  // ===================================================================
  // 7. VIEWS
  // ===================================================================
  function renderDashboard(root) {
    const s = loadState();
    const t = dict();
    const overall = getOverallPct(s);
    const weekly = getWeekly(s);
    const maxW = Math.max(50, ...weekly.map((w) => w.xp));
    const todayKey = new Date().toISOString().split("T")[0];
    const todayXP = s.dailyActivity[todayKey] || 0;
    const dailyPct = Math.min(100, Math.round((todayXP / s.dailyGoal) * 100));
    const nextList = LESSONS.filter((l) => !s.completedLessons.includes(l.id)).slice(0, 4);
    const continueLesson = nextList[0] || LESSONS[0];
    const recent = s.recentLessons.map((id) => LESSONS.find((l) => l.id === id)).filter(Boolean).slice(0, 4);

    root.innerHTML = `
      <section class="glass-card mb-4">
        <div class="flex flex-wrap justify-between items-center gap-4">
          <div class="flex items-center gap-3">
            <div style="font-size:2.9rem;line-height:1;">${esc(s.avatar)}</div>
            <div>
              <span class="tag tag-blue mb-2">✨ ${esc(t.tagline)}</span>
              <h1 class="page-title" style="margin-bottom:4px;"><span class="gradient-text">${esc(t.brand)}</span></h1>
              <p class="muted small">${esc(t.ui.welcome)}, <strong>${esc(s.username)}</strong> — Lv ${s.level}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary" id="dash-continue">▶ ${esc(t.ui.continueLearning)}</button>
            <button class="btn" id="dash-editor">💻 ${esc(t.nav.editor)}</button>
          </div>
        </div>
        <div class="mt-4">
          <div class="flex justify-between small mb-2">
            <span class="muted">${esc(t.ui.overallProgress)}</span>
            <strong style="color:var(--neon-blue);">${overall}%</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${overall}%"></div></div>
        </div>
      </section>

      <section class="grid grid-4 mb-4">
        <div class="glass-card card-hover"><div class="xs dim">🏆 XP</div><div class="stat-value gradient-text mt-2">${s.xp}</div><div class="xs muted mt-2">Level ${s.level}</div></div>
        <div class="glass-card card-hover"><div class="xs dim">📚 ${esc(t.nav.lessons)}</div><div class="stat-value mt-2" style="color:var(--neon-blue);">${s.completedLessons.length}/${LESSONS.length}</div><div class="xs muted mt-2">${esc(t.ui.completed)}</div></div>
        <div class="glass-card card-hover"><div class="xs dim">✅ ${esc(t.nav.exercises)}</div><div class="stat-value mt-2" style="color:var(--neon-cyan);">${s.completedExercises.length}/${EXERCISES.length}</div><div class="xs muted mt-2">${esc(t.ui.completed)}</div></div>
        <div class="glass-card card-hover"><div class="xs dim">🔥 Streak</div><div class="stat-value mt-2" style="color:var(--neon-yellow);">${s.streak}</div><div class="xs muted mt-2">🚀 ${s.completedProjects.length} ${esc(t.nav.projects)}</div></div>
      </section>

      <section class="grid grid-3 mb-4">
        <div class="glass-card">
          <h2 class="section-title">🎯 ${esc(t.ui.dailyGoal)}</h2>
          <div class="stat-value gradient-text">${todayXP} <span class="small muted">/ ${s.dailyGoal} XP</span></div>
          <div class="progress-track mt-3 mb-2"><div class="progress-fill" style="width:${dailyPct}%"></div></div>
          <p class="xs muted">${dailyPct >= 100 ? "🎉 Daily goal reached!" : `${s.dailyGoal - todayXP} XP left today`}</p>
        </div>
        <div class="glass-card" style="grid-column:span 2;">
          <h2 class="section-title">📊 ${esc(t.ui.weeklyStats)}</h2>
          <div class="weekly-chart">
            ${weekly.map((w) => {
              const h = Math.max(8, Math.round((w.xp / maxW) * 100));
              return `<div class="chart-col"><div class="xs" style="color:var(--neon-blue);">${w.xp || ""}</div><div class="chart-bar" style="height:${h}%;opacity:${w.xp ? 1 : 0.22};"></div><div class="xs dim">${w.day}</div></div>`;
            }).join("")}
          </div>
        </div>
      </section>

      <section class="mb-4">
        <h2 class="section-title">🎓 ${esc(t.nav.courses)}</h2>
        <div class="grid grid-5">
          ${COURSES.map((c) => {
            const list = LESSONS.filter((l) => l.course === c.slug);
            const done = list.filter((l) => s.completedLessons.includes(l.id)).length;
            const pct = list.length ? Math.round((done / list.length) * 100) : 0;
            return `
              <button class="glass-card card-hover" style="text-align:start;cursor:pointer;border-top:3px solid ${c.color};" data-open-course="${c.slug}">
                <div style="font-size:1.85rem;margin-bottom:8px;">${c.icon}</div>
                <div style="font-weight:800;margin-bottom:4px;">${esc(tr(c.title))}</div>
                <div class="xs muted mb-3">${done}/${list.length} ${esc(t.nav.lessons)}</div>
                <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${pct}%;background:${c.color};"></div></div>
              </button>
            `;
          }).join("")}
        </div>
      </section>

      <section class="grid grid-2 mb-4">
        <div class="glass-card">
          <h2 class="section-title">✨ ${esc(t.ui.recommended)}</h2>
          <div class="flex flex-col gap-2">
            ${nextList.map((l) => `
              <button class="glass-card card-hover" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;" data-go-lesson="${l.id}">
                <span style="font-weight:700;font-size:.9rem;text-align:start;">${esc(tr(l.title))}</span>
                <span class="tag tag-cyan">+${l.xp} XP</span>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="glass-card">
          <h2 class="section-title">🕒 ${esc(t.ui.recent)}</h2>
          ${recent.length === 0
            ? `<p class="muted small" style="padding:24px 0;text-align:center;">${esc(t.ui.noActivity)}</p>`
            : `<div class="flex flex-col gap-2">${recent.map((l) => `
                <button class="glass-card card-hover" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;" data-go-lesson="${l.id}">
                  <span>${s.completedLessons.includes(l.id) ? "✅" : "📖"} ${esc(tr(l.title))}</span>
                  <span class="tag tag-blue">${l.course.toUpperCase()}</span>
                </button>`).join("")}</div>`
          }
        </div>
      </section>

      <section class="glass-card">
        <div class="flex justify-between items-center mb-3">
          <h2 class="section-title" style="margin:0;">🏅 ${esc(t.ui.badges)}</h2>
          <span class="tag tag-yellow">${s.badges.length} / ${ACHIEVEMENTS.length}</span>
        </div>
        <div class="grid grid-5">
          ${ACHIEVEMENTS.map((a) => `
            <div class="badge-item ${s.badges.includes(a.slug) ? "unlocked" : "locked"}">
              <div style="font-size:1.7rem;margin-bottom:6px;">${a.icon}</div>
              <div class="xs" style="font-weight:800;">${esc(tr(a.title))}</div>
              <div class="xs dim mt-2">${esc(a.desc)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `;

    document.getElementById("dash-continue").addEventListener("click", () => navigate("lessons", { activeLessonId: continueLesson.id, lessonCourse: "all" }));
    document.getElementById("dash-editor").addEventListener("click", () => navigate("editor"));
    root.querySelectorAll("[data-open-course]").forEach((b) => b.addEventListener("click", () => navigate("lessons", { lessonCourse: b.getAttribute("data-open-course") })));
    root.querySelectorAll("[data-go-lesson]").forEach((b) => b.addEventListener("click", () => navigate("lessons", { activeLessonId: b.getAttribute("data-go-lesson"), lessonCourse: "all" })));
  }

  function renderCourses(root) {
    const s = loadState();
    const t = dict();
    root.innerHTML = `
      <div class="mb-4">
        <h1 class="page-title"><span class="gradient-text">🎓 ${esc(t.nav.courses)}</span></h1>
        <p class="muted small">Beginner → Intermediate → Advanced → Professional</p>
      </div>
      <div class="grid grid-2">
        ${COURSES.map((c) => {
          const list = LESSONS.filter((l) => l.course === c.slug);
          const done = list.filter((l) => s.completedLessons.includes(l.id)).length;
          const pct = list.length ? Math.round((done / list.length) * 100) : 0;
          return `
            <article class="glass-card card-hover" style="border-top:3px solid ${c.color};">
              <div class="flex items-center gap-3 mb-3">
                <div style="width:54px;height:54px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.85rem;background:${c.color}22;border:1px solid ${c.color}55;">${c.icon}</div>
                <div>
                  <h2 style="font-size:1.28rem;font-weight:800;">${esc(tr(c.title))}</h2>
                  <span class="tag tag-blue">${pct}% ${esc(t.ui.completed)}</span>
                </div>
              </div>
              <p class="muted small mb-4">${esc(tr(c.desc))}</p>
              <div class="progress-track mb-4" style="height:8px;"><div class="progress-fill" style="width:${pct}%;background:${c.color};"></div></div>
              <div class="flex flex-wrap gap-2">
                <button class="btn btn-primary btn-sm" data-c-lessons="${c.slug}">📚 ${esc(t.ui.openAcademy)}</button>
                <button class="btn btn-sm" data-c-ex="${c.slug}">✅ ${esc(t.nav.exercises)}</button>
                <button class="btn btn-sm" data-c-proj="${c.slug}">🚀 ${esc(t.nav.projects)}</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
    root.querySelectorAll("[data-c-lessons]").forEach((b) => b.addEventListener("click", () => navigate("lessons", { lessonCourse: b.getAttribute("data-c-lessons") })));
    root.querySelectorAll("[data-c-ex]").forEach((b) => b.addEventListener("click", () => navigate("exercises", { exFilter: b.getAttribute("data-c-ex"), activeExId: null })));
    root.querySelectorAll("[data-c-proj]").forEach((b) => b.addEventListener("click", () => navigate("projects", { projFilter: b.getAttribute("data-c-proj"), activeProjId: null })));
  }

  function renderLessons(root) {
    const s = loadState();
    const t = dict();
    const list = LESSONS.filter((l) => {
      if (uiState.lessonCourse === "fav" && !s.favorites.includes(l.id)) return false;
      if (uiState.lessonCourse !== "all" && uiState.lessonCourse !== "fav" && l.course !== uiState.lessonCourse) return false;
      if (uiState.lessonLevel !== "all" && l.level !== uiState.lessonLevel) return false;
      if (uiState.lessonSearch && !(tr(l.title) + " " + tr(l.simple)).toLowerCase().includes(uiState.lessonSearch.toLowerCase())) return false;
      return true;
    });
    if (!list.some((l) => l.id === uiState.activeLessonId)) uiState.activeLessonId = list[0]?.id || null;
    const lesson = list.find((l) => l.id === uiState.activeLessonId);
    const idx = list.findIndex((l) => l.id === uiState.activeLessonId);
    const isDone = lesson && s.completedLessons.includes(lesson.id);
    const isFav = lesson && s.favorites.includes(lesson.id);

    root.innerHTML = `
      <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h1 class="page-title" style="margin:0;"><span class="gradient-text">📚 ${esc(t.nav.lessons)}</span></h1>
        <div class="flex flex-wrap gap-2">
          <input id="l-search" class="input" style="width:200px;" placeholder="${esc(t.ui.search)}" value="${esc(uiState.lessonSearch)}" />
          <select id="l-course" class="select" style="width:160px;">
            <option value="all">All Academies</option>
            <option value="fav" ${uiState.lessonCourse === "fav" ? "selected" : ""}>⭐ Favorites</option>
            ${COURSES.map((c) => `<option value="${c.slug}" ${uiState.lessonCourse === c.slug ? "selected" : ""}>${c.icon} ${esc(tr(c.title))}</option>`).join("")}
          </select>
          <select id="l-level" class="select" style="width:140px;">
            ${Object.entries(t.levels).map(([k, v]) => `<option value="${k}" ${uiState.lessonLevel === k ? "selected" : ""}>${esc(v)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="lessons-split">
        <div class="glass-card" style="padding:12px;max-height:76vh;overflow-y:auto;">
          ${list.map((l) => `
            <button class="nav-link ${l.id === uiState.activeLessonId ? "active" : ""}" style="margin-bottom:4px;" data-pick-lesson="${l.id}">
              <span>${s.completedLessons.includes(l.id) ? "✅" : "📘"}</span>
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(tr(l.title))}</span>
              <span class="xs dim">${l.xp}XP</span>
            </button>
          `).join("") || `<p class="muted small" style="padding:16px;text-align:center;">No matching lessons.</p>`}
        </div>

        <div>
          ${lesson ? `
            <div class="glass-card mb-4">
              <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
                <div class="flex flex-wrap gap-2">
                  <span class="tag tag-purple">${lesson.course.toUpperCase()}</span>
                  <span class="tag tag-cyan">${esc(t.levels[lesson.level] || lesson.level)}</span>
                  <span class="tag tag-yellow">+${lesson.xp} XP</span>
                </div>
                <button class="btn btn-sm" id="l-fav">${isFav ? "⭐ Saved" : "☆ Favorite"}</button>
              </div>
              <h2 style="font-size:1.65rem;font-weight:900;margin-bottom:10px;">${esc(tr(lesson.title))}</h2>
              <div class="callout"><strong>🎯 Objectives</strong><ul style="padding-inline-start:18px;margin-top:6px;" class="small muted">${lesson.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>
            </div>

            <div class="glass-card mb-4">
              <h3 class="section-title">💡 Simple Explanation</h3>
              <p class="mb-4">${esc(tr(lesson.simple))}</p>
              <h3 class="section-title">📖 Detailed Explanation</h3>
              <p class="muted mb-4">${esc(lesson.detailed)}</p>
              <h3 class="section-title">🛠️ Practical Context</h3>
              <p class="muted mb-4">${esc(lesson.practical)}</p>
              <div class="flex justify-between items-center mb-2">
                <h3 class="section-title" style="margin:0;">💻 Code Example</h3>
                <button class="btn btn-sm" id="l-copy">📋 ${esc(t.ui.copy)}</button>
              </div>
              <pre class="code-block mb-3">${esc(lesson.code)}</pre>
              <div class="callout callout-tip mb-4"><strong>👁️ Expected Output:</strong><div class="small muted mt-2">${esc(lesson.expected)}</div></div>
              <div class="grid grid-2">
                <div class="callout callout-warn"><strong>⚠️ Common Mistakes</strong><ul style="padding-inline-start:18px;margin-top:6px;" class="small muted">${lesson.mistakes.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>
                <div class="callout callout-purple"><strong>★ Important Notes</strong><ul style="padding-inline-start:18px;margin-top:6px;" class="small muted">${lesson.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>
              </div>
            </div>

            <div class="glass-card mb-4">
              <h3 class="section-title">🧠 Mini Quiz</h3>
              <p style="font-weight:700;" class="mb-3">${esc(lesson.quiz.q)}</p>
              <div class="flex flex-col gap-2">
                ${lesson.quiz.options.map((opt, i) => `<button class="option-btn" data-mq="${i}"><span class="option-letter">${String.fromCharCode(65 + i)}</span><span>${esc(opt)}</span></button>`).join("")}
              </div>
              <div id="mq-fb" class="small mt-3"></div>
            </div>

            <div class="glass-card flex flex-wrap justify-between items-center gap-3">
              <div class="flex gap-2">
                ${idx > 0 ? `<button class="btn btn-sm" id="l-prev">← Prev</button>` : ""}
                ${idx < list.length - 1 ? `<button class="btn btn-sm" id="l-next">Next →</button>` : ""}
              </div>
              <button class="btn ${isDone ? "btn-success" : "btn-primary"}" id="l-complete">
                ${isDone ? `✅ ${esc(t.ui.completed)}` : `🎉 ${esc(t.ui.markComplete)} (+${lesson.xp} XP)`}
              </button>
            </div>
          ` : `<div class="glass-card muted">Select a lesson from the list.</div>`}
        </div>
      </div>
    `;

    document.getElementById("l-search").addEventListener("input", (e) => { uiState.lessonSearch = e.target.value; renderLessons(root); });
    document.getElementById("l-course").addEventListener("change", (e) => { uiState.lessonCourse = e.target.value; renderLessons(root); });
    document.getElementById("l-level").addEventListener("change", (e) => { uiState.lessonLevel = e.target.value; renderLessons(root); });
    root.querySelectorAll("[data-pick-lesson]").forEach((b) => {
      b.addEventListener("click", () => {
        uiState.activeLessonId = b.getAttribute("data-pick-lesson");
        mutateState((st) => { st.recentLessons = [uiState.activeLessonId, ...st.recentLessons.filter((x) => x !== uiState.activeLessonId)].slice(0, 8); });
        renderLessons(root);
      });
    });

    if (lesson) {
      document.getElementById("l-copy").addEventListener("click", () => { navigator.clipboard.writeText(lesson.code); toast("Code copied!", "success"); });
      document.getElementById("l-fav").addEventListener("click", () => {
        mutateState((st) => { st.favorites = st.favorites.includes(lesson.id) ? st.favorites.filter((x) => x !== lesson.id) : [...st.favorites, lesson.id]; });
        renderLessons(root);
      });
      root.querySelectorAll("[data-mq]").forEach((b) => {
        b.addEventListener("click", () => {
          root.querySelectorAll("[data-mq]").forEach((x) => x.classList.remove("correct", "wrong"));
          const pick = Number(b.getAttribute("data-mq"));
          const fb = document.getElementById("mq-fb");
          if (pick === lesson.quiz.answer) { b.classList.add("correct"); fb.innerHTML = `<span style="color:var(--neon-cyan);font-weight:700;">✅ Correct!</span>`; }
          else { b.classList.add("wrong"); fb.innerHTML = `<span style="color:var(--neon-red);font-weight:700;">❌ Try again!</span>`; }
        });
      });
      document.getElementById("l-complete").addEventListener("click", () => {
        let earned = false;
        mutateState((st) => {
          st.recentLessons = [lesson.id, ...st.recentLessons.filter((x) => x !== lesson.id)].slice(0, 8);
          if (!st.completedLessons.includes(lesson.id)) { st.completedLessons.push(lesson.id); awardXP(st, lesson.xp); earned = true; }
        });
        toast(earned ? `Lesson completed! +${lesson.xp} XP 🎉` : "Already completed!", "success");
        renderApp();
      });
      document.getElementById("l-prev")?.addEventListener("click", () => { uiState.activeLessonId = list[idx - 1].id; renderLessons(root); window.scrollTo(0, 0); });
      document.getElementById("l-next")?.addEventListener("click", () => { uiState.activeLessonId = list[idx + 1].id; renderLessons(root); window.scrollTo(0, 0); });
    }
  }

  function renderEditor(root) {
    const t = dict();
    const defaults = {
      html: `<div class="hero">\n  <h1>Youssef Web Academy</h1>\n  <p>Edit HTML, CSS &amp; JS and click <strong>Run Code</strong>!</p>\n  <button id="demoBtn">Click for Neon Magic ✨</button>\n</div>`,
      css: `body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at top,#121238,#05050a);color:#e6ecff;font-family:system-ui}.hero{text-align:center;padding:34px;border-radius:18px;background:rgba(16,16,36,.8);border:1px solid rgba(0,212,255,.45)}h1{color:#00d4ff;margin-top:0}button{margin-top:10px;padding:12px 24px;border:none;border-radius:10px;background:linear-gradient(135deg,#00d4ff,#b24bff);color:#05050a;font-weight:800;cursor:pointer}`,
      javascript: `const btn = document.getElementById("demoBtn");\nlet count = 0;\nconsole.log("Playground ready!");\nif (btn) btn.addEventListener("click", () => {\n  count++;\n  btn.textContent = "Clicked " + count + "x ⚡";\n  console.log("Clicks:", count);\n});`,
      python: `# Real Python in your browser (Pyodide)\nfor i in range(1, 6):\n    print(f"Step {i}: {i} squared = {i*i}")`,
    };
    if (!uiState.editorFiles) {
      const saved = loadState().savedEditor;
      uiState.editorFiles = saved ? { ...defaults, ...saved } : { ...defaults };
    }

    root.innerHTML = `
      <div class="mb-4">
        <h1 class="page-title"><span class="gradient-text">💻 ${esc(t.nav.editor)}</span></h1>
        <p class="muted small">Live HTML / CSS / JavaScript sandbox + real in-browser Python (Pyodide).</p>
      </div>
      <div class="editor-shell" id="ed-shell">
        <div class="editor-toolbar">
          <div class="editor-tabs">
            ${[["html", "📄 HTML"], ["css", "🎨 CSS"], ["javascript", "⚡ JS"], ["python", "🐍 Python"]].map(([k, l]) => `
              <button class="tab-btn ${uiState.editorTab === k ? "active" : ""}" data-etab="${k}">${l}</button>
            `).join("")}
          </div>
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary btn-sm" id="ed-run">▶ ${esc(t.ui.run)}</button>
            <button class="btn btn-sm" id="ed-save">💾 ${esc(t.ui.save)}</button>
            <button class="btn btn-sm" id="ed-copy">📋 ${esc(t.ui.copy)}</button>
            <button class="btn btn-sm" id="ed-dl">⬇ ${esc(t.ui.download)}</button>
            <button class="btn btn-sm" id="ed-clr">🧹 ${esc(t.ui.clear)}</button>
            <button class="btn btn-sm" id="ed-rst">↺ ${esc(t.ui.reset)}</button>
            <button class="btn btn-sm" id="ed-full">⛶ Fullscreen</button>
          </div>
        </div>
        <div class="grid grid-2" style="gap:0;">
          <div style="border-inline-end:1px solid var(--border-subtle);">
            <div class="code-editor-wrap">
              <div class="line-numbers" id="ed-gutter">1</div>
              <textarea id="ed-area" class="code-textarea" spellcheck="false"></textarea>
            </div>
            <div class="console-box">
              <div class="xs dim mb-2">CONSOLE OUTPUT</div>
              <div id="ed-console" class="muted">Click ▶ Run Code to execute.</div>
            </div>
          </div>
          <div style="padding:14px;display:flex;flex-direction:column;">
            <div class="xs dim mb-2" id="ed-label">Live Preview (Sandboxed)</div>
            <iframe id="ed-frame" class="preview-iframe" sandbox="allow-scripts" title="Preview" style="flex:1;min-height:420px;"></iframe>
            <div id="ed-pyout" class="code-block" style="display:none;flex:1;min-height:420px;white-space:pre-wrap;"></div>
          </div>
        </div>
      </div>
    `;

    const area = document.getElementById("ed-area");
    const gutter = document.getElementById("ed-gutter");
    const frame = document.getElementById("ed-frame");
    const pyout = document.getElementById("ed-pyout");
    const con = document.getElementById("ed-console");
    const label = document.getElementById("ed-label");

    function loadTab(tab) {
      uiState.editorTab = tab;
      root.querySelectorAll("[data-etab]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-etab") === tab));
      area.value = uiState.editorFiles[tab];
      syncLines(area, gutter);
      const isPy = tab === "python";
      frame.style.display = isPy ? "none" : "block";
      pyout.style.display = isPy ? "block" : "none";
      label.textContent = isPy ? "Python Terminal (Pyodide)" : "Live Preview (Sandboxed)";
    }

    bindEditorArea(area, gutter);
    area.addEventListener("input", () => { uiState.editorFiles[uiState.editorTab] = area.value; });
    root.querySelectorAll("[data-etab]").forEach((b) => b.addEventListener("click", () => loadTab(b.getAttribute("data-etab"))));

    async function run() {
      con.innerHTML = "";
      if (uiState.editorTab === "python") {
        pyout.textContent = "⏳ Loading Pyodide Python runtime...";
        const res = await runPython(uiState.editorFiles.python);
        if (res.error) { pyout.textContent = "❌ " + res.error; con.innerHTML = `<div class="console-err">${esc(res.error)}</div>`; }
        else { const out = res.logs.join("\n") || "(Finished)"; pyout.textContent = out; con.innerHTML = `<div class="console-line">${esc(out)}</div>`; }
        return;
      }
      const f = uiState.editorFiles;
      frame.srcdoc = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><style>${f.css}</style></head><body>${f.html}<script>(function(){const s=(lv,a)=>parent.postMessage({type:'ywa-ed-log',lv,txt:a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')},'*');console.log=(...a)=>s('log',a);console.error=(...a)=>s('err',a);window.addEventListener('error',e=>s('err',['Error: '+e.message]))})();<\/script><script>try{${f.javascript}}catch(e){console.error(e.message)}<\/script></body></html>`;
    }

    document.getElementById("ed-run").addEventListener("click", run);
    document.getElementById("ed-save").addEventListener("click", () => { mutateState((st) => { st.savedEditor = { ...uiState.editorFiles }; }); toast("Project saved!", "success"); });
    document.getElementById("ed-copy").addEventListener("click", () => { navigator.clipboard.writeText(uiState.editorFiles[uiState.editorTab]); toast("Copied!", "success"); });
    document.getElementById("ed-dl").addEventListener("click", () => {
      const ext = uiState.editorTab === "javascript" ? "js" : uiState.editorTab === "python" ? "py" : uiState.editorTab;
      downloadText("youssef-academy." + ext, uiState.editorFiles[uiState.editorTab]);
    });
    document.getElementById("ed-clr").addEventListener("click", () => { uiState.editorFiles[uiState.editorTab] = ""; area.value = ""; syncLines(area, gutter); con.innerHTML = ""; });
    document.getElementById("ed-rst").addEventListener("click", () => { uiState.editorFiles[uiState.editorTab] = defaults[uiState.editorTab]; loadTab(uiState.editorTab); run(); });
    document.getElementById("ed-full").addEventListener("click", () => document.getElementById("ed-shell").classList.toggle("fullscreen-editor"));

    loadTab(uiState.editorTab);
    run();
  }

  window.addEventListener("message", (e) => {
    if (e.data && e.data.type === "ywa-ed-log") {
      const con = document.getElementById("ed-console");
      if (!con) return;
      const d = document.createElement("div");
      d.className = e.data.lv === "err" ? "console-err" : "console-line";
      d.textContent = e.data.txt;
      con.appendChild(d);
    }
  });

  function renderExercises(root) {
    const s = loadState();
    const t = dict();
    if (!uiState.activeExId) {
      const list = EXERCISES.filter((e) => uiState.exFilter === "all" || e.course === uiState.exFilter);
      root.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div>
            <h1 class="page-title"><span class="gradient-text">✅ ${esc(t.nav.exercises)}</span></h1>
            <p class="muted small">Real automatic grading with syntax checks, DOM tests, CSS rules &amp; execution.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${["all", "html", "css", "javascript", "python"].map((c) => `
              <button class="btn btn-sm ${uiState.exFilter === c ? "btn-primary" : ""}" data-exf="${c}">${c.toUpperCase()}</button>
            `).join("")}
          </div>
        </div>
        <div class="grid grid-3">
          ${list.map((ex) => {
            const done = s.completedExercises.includes(ex.id);
            return `
              <article class="glass-card card-hover" style="cursor:pointer;${done ? "border-color:rgba(0,255,213,0.5);" : ""}" data-open-ex="${ex.id}">
                <div class="flex justify-between items-center mb-2"><span class="tag tag-purple">${ex.language.toUpperCase()}</span><span class="tag tag-yellow">+${ex.xp} XP</span></div>
                <h2 style="font-size:1.05rem;font-weight:800;margin-bottom:8px;">${done ? "✅ " : ""}${esc(tr(ex.title))}</h2>
                <p class="muted small mb-3">${esc(tr(ex.instructions))}</p>
                <span class="small" style="color:var(--neon-blue);font-weight:700;">Start →</span>
              </article>
            `;
          }).join("")}
        </div>
      `;
      root.querySelectorAll("[data-exf]").forEach((b) => b.addEventListener("click", () => { uiState.exFilter = b.getAttribute("data-exf"); renderExercises(root); }));
      root.querySelectorAll("[data-open-ex]").forEach((c) => c.addEventListener("click", () => { uiState.activeExId = c.getAttribute("data-open-ex"); renderExercises(root); }));
      return;
    }

    const ex = EXERCISES.find((e) => e.id === uiState.activeExId);
    root.innerHTML = `
      <button class="btn btn-sm mb-4" id="ex-back">← All Exercises</button>
      <div class="glass-card mb-4">
        <div class="flex gap-2 mb-2"><span class="tag tag-purple">${ex.language.toUpperCase()}</span><span class="tag tag-yellow">+${ex.xp} XP</span></div>
        <h1 style="font-size:1.6rem;font-weight:900;margin-bottom:6px;">${esc(tr(ex.title))}</h1>
        <p class="muted">${esc(tr(ex.instructions))}</p>
      </div>
      <div class="editor-shell mb-4">
        <div class="editor-toolbar">
          <span class="tag tag-blue">${ex.language.toUpperCase()}</span>
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary btn-sm" id="ex-check">✓ ${esc(t.ui.check)}</button>
            <button class="btn btn-sm" id="ex-hint">💡 ${esc(t.ui.hints)}</button>
            <button class="btn btn-sm" id="ex-sol">👁️ ${esc(t.ui.solution)}</button>
            <button class="btn btn-sm" id="ex-rst">↺ ${esc(t.ui.reset)}</button>
          </div>
        </div>
        <div class="code-editor-wrap">
          <div class="line-numbers" id="ex-gutter">1</div>
          <textarea id="ex-code" class="code-textarea" spellcheck="false"></textarea>
        </div>
      </div>
      <div id="ex-res" class="mb-3"></div>
      <div id="ex-hints" class="mb-3" style="display:none;"></div>
      <div id="ex-solbox" class="mb-3" style="display:none;"></div>
    `;
    const area = document.getElementById("ex-code");
    const gutter = document.getElementById("ex-gutter");
    area.value = ex.starter;
    bindEditorArea(area, gutter);

    document.getElementById("ex-back").addEventListener("click", () => { uiState.activeExId = null; renderExercises(root); });
    document.getElementById("ex-rst").addEventListener("click", () => { area.value = ex.starter; syncLines(area, gutter); document.getElementById("ex-res").innerHTML = ""; });
    document.getElementById("ex-hint").addEventListener("click", () => {
      const b = document.getElementById("ex-hints");
      b.style.display = b.style.display === "none" ? "block" : "none";
      b.innerHTML = `<div class="callout"><strong>💡 Hints</strong><ul style="padding-inline-start:18px;margin-top:6px;" class="small muted">${ex.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></div>`;
    });
    document.getElementById("ex-sol").addEventListener("click", () => {
      const b = document.getElementById("ex-solbox");
      b.style.display = b.style.display === "none" ? "block" : "none";
      b.innerHTML = `<div class="glass-card"><strong style="color:var(--neon-purple);">Correct Solution:</strong><pre class="code-block mt-2">${esc(ex.solution)}</pre></div>`;
    });
    document.getElementById("ex-check").addEventListener("click", async () => {
      const box = document.getElementById("ex-res");
      box.innerHTML = `<div class="glass-card muted">⏳ Checking answer...</div>`;
      const res = await gradeExercise(ex, area.value);
      if (res.correct) {
        let earned = false;
        mutateState((st) => { if (!st.completedExercises.includes(ex.id)) { st.completedExercises.push(ex.id); awardXP(st, ex.xp); earned = true; } });
        toast(earned ? `Correct! +${ex.xp} XP 🎉` : "Correct! ✓", "success");
        renderSidebar();
      }
      box.innerHTML = `
        <div class="callout ${res.correct ? "callout-tip" : "callout-warn"}">
          <div class="flex justify-between items-center mb-2">
            <strong style="color:${res.correct ? "var(--neon-cyan)" : "var(--neon-red)"};">${res.correct ? "✅ Correct! Great Job!" : "❌ Incorrect — Explanation"}</strong>
            <span class="tag ${res.correct ? "tag-cyan" : "tag-red"}">Score: ${res.score}/${res.maxScore}</span>
          </div>
          ${res.passed.map((p) => `<div class="small" style="color:var(--neon-cyan);">✓ ${esc(p)}</div>`).join("")}
          ${res.mistakes.map((m) => `<div class="small" style="color:#ff9aa2;">• ${esc(m)}</div>`).join("")}
          ${res.output ? `<pre class="code-block mt-2">${esc(res.output)}</pre>` : ""}
          ${!res.correct ? `<div class="small muted mt-3">Correct Answer:<pre class="code-block mt-2">${esc(ex.solution)}</pre></div>` : ""}
        </div>
      `;
    });
  }

  function renderExams(root) {
    const s = loadState();
    const t = dict();
    if (uiState.examTimer) { clearInterval(uiState.examTimer); uiState.examTimer = null; }
    uiState.activeExamId = null;
    {
      root.innerHTML = `
        <div class="mb-4">
          <h1 class="page-title"><span class="gradient-text">📝 ${esc(t.nav.exams)}</span></h1>
          <p class="muted small">10, 20 &amp; 30-question timed exams with automatic grading and detailed review.</p>
        </div>
        <div class="grid grid-3 mb-4">
          ${EXAMS.map((ex) => {
            const best = s.examHistory.filter((h) => h.id === ex.id).sort((a, b) => b.percent - a.percent)[0];
            return `
              <article class="glass-card card-hover">
                <div class="flex justify-between items-center mb-2"><span class="tag tag-blue">${ex.count} Qs</span><span class="tag tag-yellow">+${ex.xp} XP</span></div>
                <h2 style="font-size:1.12rem;font-weight:800;margin-bottom:8px;">${esc(tr(ex.title))}</h2>
                <p class="small muted mb-4">⏱️ ${Math.round(ex.timeLimit / 60)} min · ${esc(ex.level)} ${best ? `<br><strong style="color:var(--neon-cyan);">Best: ${best.percent}%</strong>` : ""}</p>
                <button class="btn btn-primary" style="width:100%;" data-start-exam="${ex.id}">${best ? "↻ Retake" : "▶ Start Exam"}</button>
              </article>
            `;
          }).join("")}
        </div>
        <div class="glass-card">
          <h2 class="section-title">📜 Exam History</h2>
          ${s.examHistory.length === 0 ? `<p class="muted small">No exams taken yet.</p>` : s.examHistory.map((h) => `
            <div class="flex justify-between items-center" style="padding:10px 0;border-bottom:1px solid var(--border-subtle);">
              <div><strong>${esc(h.title)}</strong><div class="xs dim">${new Date(h.date).toLocaleString()}</div></div>
              <span class="tag ${h.passed ? "tag-cyan" : "tag-red"}">${h.score}/${h.total} (${h.percent}%)</span>
            </div>
          `).join("")}
        </div>
      `;
      root.querySelectorAll("[data-start-exam]").forEach((b) => b.addEventListener("click", () => startTimedExam(root, b.getAttribute("data-start-exam"))));
      return;
    }
  }

  function startTimedExam(root, examId) {
    const exam = EXAMS.find((e) => e.id === examId);
    if (!exam) return;
    uiState.activeExamId = examId;
    let idx = 0;
    let left = exam.timeLimit;
    const answers = new Array(exam.questions.length).fill(null);

    const fmt = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

    function submit() {
      if (uiState.examTimer) { clearInterval(uiState.examTimer); uiState.examTimer = null; }
      let correct = 0;
      exam.questions.forEach((q, i) => { if (answers[i] === q.answer) correct++; });
      const percent = Math.round((correct / exam.questions.length) * 100);
      const passed = percent >= 70;
      const earnedXP = Math.round((percent / 100) * exam.xp);
      mutateState((st) => {
        st.examHistory.unshift({ id: exam.id, title: exam.title.en, score: correct, total: exam.questions.length, percent, passed, date: new Date().toISOString() });
        awardXP(st, earnedXP);
      });
      renderSidebar();

      root.innerHTML = `
        <div class="glass-card mb-4" style="text-align:center;padding:32px;">
          <div style="font-size:3rem;">${passed ? "🎓" : "💪"}</div>
          <h1 class="page-title mt-2">${passed ? "Passed! Congratulations!" : "Keep Practicing!"}</h1>
          <div class="stat-value gradient-text" style="font-size:3rem;">${percent}%</div>
          <p class="muted mt-2">${correct}/${exam.questions.length} Correct · +${earnedXP} XP</p>
          <div class="flex flex-wrap gap-2 mt-4" style="justify-content:center;">
            <button class="btn btn-primary" id="exm-retry">↻ Retry</button>
            <button class="btn" id="exm-back">← All Exams</button>
          </div>
        </div>
        <div class="glass-card flex flex-col gap-2">
          <h2 class="section-title">📋 Explanations</h2>
          ${exam.questions.map((q, i) => {
            const ok = answers[i] === q.answer;
            return `<div class="callout ${ok ? "callout-tip" : "callout-warn"}"><div style="font-weight:700;">${ok ? "✅" : "❌"} Q${i + 1}. ${esc(q.q)}</div><div class="xs muted mt-2">Correct: <strong style="color:var(--neon-cyan);">${esc(q.options[q.answer])}</strong> — ${esc(q.exp)}</div></div>`;
          }).join("")}
        </div>
      `;
      document.getElementById("exm-retry").addEventListener("click", () => startTimedExam(root, examId));
      document.getElementById("exm-back").addEventListener("click", () => { uiState.activeExamId = null; renderExams(root); });
    }

    function drawQ() {
      const q = exam.questions[idx];
      root.innerHTML = `
        <div class="glass-card mb-4">
          <div class="flex justify-between items-center mb-2">
            <div><strong>${esc(tr(exam.title))}</strong><div class="xs muted">Question ${idx + 1}/${exam.questions.length}</div></div>
            <span class="tag ${left < 60 ? "tag-red" : "tag-blue"}" id="exm-clock" style="font-family:var(--font-mono);">⏱️ ${fmt(left)}</span>
          </div>
          <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${Math.round(((idx + 1) / exam.questions.length) * 100)}%"></div></div>
        </div>
        <div class="glass-card mb-4">
          <h2 style="font-size:1.18rem;font-weight:800;margin-bottom:16px;">${idx + 1}. ${esc(q.q)}</h2>
          <div class="flex flex-col gap-2">
            ${q.options.map((o, oi) => `<button class="option-btn ${answers[idx] === oi ? "selected" : ""}" data-qpick="${oi}"><span class="option-letter">${String.fromCharCode(65 + oi)}</span><span>${esc(o)}</span></button>`).join("")}
          </div>
        </div>
        <div class="flex justify-between">
          <button class="btn" id="q-prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
          ${idx < exam.questions.length - 1 ? `<button class="btn btn-primary" id="q-next">Next →</button>` : `<button class="btn btn-success" id="q-sub">✓ Submit Exam</button>`}
        </div>
      `;
      root.querySelectorAll("[data-qpick]").forEach((b) => b.addEventListener("click", () => { answers[idx] = Number(b.getAttribute("data-qpick")); drawQ(); }));
      document.getElementById("q-prev")?.addEventListener("click", () => { idx--; drawQ(); });
      document.getElementById("q-next")?.addEventListener("click", () => { idx++; drawQ(); });
      document.getElementById("q-sub")?.addEventListener("click", submit);
    }

    if (uiState.examTimer) clearInterval(uiState.examTimer);
    uiState.examTimer = setInterval(() => {
      left--;
      const el = document.getElementById("exm-clock");
      if (el) el.textContent = "⏱️ " + fmt(Math.max(0, left));
      if (left <= 0) submit();
    }, 1000);
    drawQ();
  }

  function renderProjects(root) {
    const s = loadState();
    const t = dict();
    if (!uiState.activeProjId) {
      const list = PROJECTS.filter((p) => uiState.projFilter === "all" || p.course === uiState.projFilter);
      root.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
          <h1 class="page-title" style="margin:0;"><span class="gradient-text">🚀 ${esc(t.nav.projects)}</span></h1>
          <div class="flex flex-wrap gap-2">
            ${["all", "html", "css", "javascript", "python"].map((c) => `<button class="btn btn-sm ${uiState.projFilter === c ? "btn-primary" : ""}" data-pf="${c}">${c.toUpperCase()}</button>`).join("")}
          </div>
        </div>
        <div class="grid grid-2">
          ${list.map((p) => `
            <article class="glass-card card-hover" style="cursor:pointer;" data-open-p="${p.id}">
              <div class="flex justify-between items-center mb-2"><span class="tag tag-purple">${p.course.toUpperCase()}</span><span class="tag tag-yellow">+${p.xp} XP</span></div>
              <h2 style="font-size:1.14rem;font-weight:800;margin-bottom:6px;">${s.completedProjects.includes(p.id) ? "✅ " : "🚀 "}${esc(tr(p.title))}</h2>
              <p class="muted small mb-3">${esc(tr(p.desc))}</p>
              <div class="flex flex-wrap gap-2">${p.skills.map((sk) => `<span class="tag tag-blue">${esc(sk)}</span>`).join("")}</div>
            </article>
          `).join("")}
        </div>
      `;
      root.querySelectorAll("[data-pf]").forEach((b) => b.addEventListener("click", () => { uiState.projFilter = b.getAttribute("data-pf"); renderProjects(root); }));
      root.querySelectorAll("[data-open-p]").forEach((c) => c.addEventListener("click", () => { uiState.activeProjId = c.getAttribute("data-open-p"); renderProjects(root); }));
      return;
    }

    const p = PROJECTS.find((x) => x.id === uiState.activeProjId);
    const isPy = p.language === "python";
    root.innerHTML = `
      <button class="btn btn-sm mb-4" id="p-back">← All Projects</button>
      <div class="glass-card mb-4">
        <div class="flex gap-2 mb-2"><span class="tag tag-purple">${p.course.toUpperCase()}</span><span class="tag tag-yellow">+${p.xp} XP</span></div>
        <h1 style="font-size:1.6rem;font-weight:900;margin-bottom:6px;">${esc(tr(p.title))}</h1>
        <p class="muted small">${esc(p.instructions)}</p>
      </div>
      <div class="editor-shell mb-4">
        <div class="editor-toolbar">
          <span class="tag tag-blue">PROJECT WORKSPACE</span>
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary btn-sm" id="p-run">▶ Run &amp; Test</button>
            <button class="btn btn-sm" id="p-sol">✨ Load Solution</button>
            <button class="btn btn-sm" id="p-rst">↺ Reset</button>
            <button class="btn btn-success btn-sm" id="p-done">✓ Complete (+${p.xp} XP)</button>
          </div>
        </div>
        <div class="grid grid-2" style="gap:0;">
          <div style="border-inline-end:1px solid var(--border-subtle);">
            <div class="code-editor-wrap"><div class="line-numbers" id="p-gutter">1</div><textarea id="p-code" class="code-textarea" spellcheck="false"></textarea></div>
          </div>
          <div style="padding:14px;">
            ${isPy ? `<div id="p-pyout" class="code-block" style="min-height:360px;white-space:pre-wrap;">Click ▶ Run &amp; Test</div>` : `<iframe id="p-frame" class="preview-iframe" sandbox="allow-scripts" title="Project Preview"></iframe>`}
          </div>
        </div>
      </div>
      <div class="glass-card" id="p-tests"></div>
    `;
    const area = document.getElementById("p-code");
    const gutter = document.getElementById("p-gutter");
    area.value = p.starter;
    bindEditorArea(area, gutter);

    async function runProj() {
      const code = area.value;
      if (isPy) {
        const el = document.getElementById("p-pyout");
        el.textContent = "⏳ Running Python...";
        const res = await runPython(code);
        el.textContent = res.error ? "❌ " + res.error : (res.logs.join("\n") || "(Done)");
      } else {
        document.getElementById("p-frame").srcdoc = code;
      }
      const res = p.tests.map((test) => ({ label: test.label, ok: test.check(code) }));
      document.getElementById("p-tests").innerHTML = `
        <h3 class="section-title">🧪 Automatic Tests (${res.filter((r) => r.ok).length}/${res.length})</h3>
        ${res.map((r) => `<div class="small" style="color:${r.ok ? "var(--neon-cyan)" : "#ff9aa2"};">${r.ok ? "✅" : "❌"} ${esc(r.label)}</div>`).join("")}
      `;
    }

    document.getElementById("p-back").addEventListener("click", () => { uiState.activeProjId = null; renderProjects(root); });
    document.getElementById("p-run").addEventListener("click", runProj);
    document.getElementById("p-rst").addEventListener("click", () => { area.value = p.starter; syncLines(area, gutter); runProj(); });
    document.getElementById("p-sol").addEventListener("click", () => { area.value = p.solution; syncLines(area, gutter); runProj(); });
    document.getElementById("p-done").addEventListener("click", () => {
      let earned = false;
      mutateState((st) => { if (!st.completedProjects.includes(p.id)) { st.completedProjects.push(p.id); awardXP(st, p.xp); earned = true; } });
      toast(earned ? `Project completed! +${p.xp} XP 🚀` : "Already completed!", "success");
      renderSidebar();
    });
    runProj();
  }

  function renderProfile(root) {
    const s = loadState();
    const overall = getOverallPct(s);
    const passed = s.examHistory.find((e) => e.passed);
    const board = [...LEADERBOARD, { name: `${s.username} (You)`, country: s.avatar, xp: s.xp, streak: s.streak, badges: s.badges.length, isYou: true }].sort((a, b) => b.xp - a.xp);
    const rank = board.findIndex((b) => b.isYou) + 1;

    root.innerHTML = `
      <section class="glass-card mb-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div style="width:76px;height:76px;border-radius:18px;background:linear-gradient(135deg,var(--neon-blue),var(--neon-purple));display:flex;align-items:center;justify-content:center;font-size:2.5rem;">${esc(s.avatar)}</div>
            <div>
              <h1 class="page-title" style="margin-bottom:4px;">${esc(s.username)}</h1>
              <div class="flex flex-wrap gap-2">
                <span class="tag tag-blue">Lv ${s.level}</span>
                <span class="tag tag-yellow">🏆 ${s.xp} XP</span>
                <span class="tag tag-cyan">Rank #${rank}</span>
              </div>
            </div>
          </div>
          <div style="text-align:center;"><div class="stat-value gradient-text" style="font-size:2.4rem;">${overall}%</div><div class="xs dim">Mastery</div></div>
        </div>
      </section>

      <section class="certificate-box mb-4">
        <span class="tag tag-cyan mb-2">🎓 OFFICIAL CERTIFICATE</span>
        <h2 class="gradient-text" style="font-size:1.85rem;font-weight:900;">YOUSSEF WEB ACADEMY</h2>
        <p class="muted small mt-2">Awarded to</p>
        <div style="font-size:1.65rem;font-weight:900;margin:8px 0;">${esc(s.username)}</div>
        <p class="muted small">${passed ? `Passed ${esc(passed.title)} with ${passed.percent}%` : `${s.completedLessons.length} lessons · ${s.completedExercises.length} exercises · ${s.xp} XP`}</p>
        <button class="btn btn-primary btn-sm mt-4 no-print" onclick="window.print()">🖨️ Print Certificate</button>
      </section>

      <div class="grid grid-2">
        <section class="glass-card">
          <h2 class="section-title">🏆 Leaderboard</h2>
          <div class="flex flex-col gap-2">
            ${board.map((row, i) => `
              <div class="flex justify-between items-center" style="padding:10px 12px;border-radius:10px;${row.isYou ? "background:rgba(0,212,255,.12);border:1px solid rgba(0,212,255,.4);" : "background:rgba(255,255,255,.03);"}">
                <div class="flex items-center gap-3"><strong>#${i + 1}</strong><span>${row.country}</span><span>${esc(row.name)}</span></div>
                <strong style="color:var(--neon-yellow);">${row.xp} XP</strong>
              </div>
            `).join("")}
          </div>
        </section>
        <section class="glass-card">
          <h2 class="section-title">🏅 Badges (${s.badges.length}/${ACHIEVEMENTS.length})</h2>
          <div class="grid grid-3">
            ${ACHIEVEMENTS.map((a) => `<div class="badge-item ${s.badges.includes(a.slug) ? "unlocked" : "locked"}"><div style="font-size:1.6rem;">${a.icon}</div><div class="xs mt-2" style="font-weight:800;">${esc(tr(a.title))}</div></div>`).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderSettings(root) {
    const s = loadState();
    const avatars = ["🧑‍💻", "👩‍💻", "👨‍🎓", "🚀", "🦊", "🦁", "⚡", "🔥", "🏆", "🎓"];
    let picked = s.avatar;

    root.innerHTML = `
      <div class="mb-4"><h1 class="page-title"><span class="gradient-text">⚙️ Settings &amp; AI Teacher</span></h1></div>
      <div class="grid grid-2">
        <section class="glass-card">
          <h2 class="section-title">👤 Profile &amp; Preferences</h2>
          <label class="small muted">Username</label>
          <input id="set-name" class="input mt-2 mb-3" value="${esc(s.username)}" />
          <label class="small muted">Avatar</label>
          <div class="flex flex-wrap gap-2 mt-2 mb-3" id="set-av"></div>
          <label class="small muted">Daily XP Goal: <strong id="set-gval" style="color:var(--neon-blue);">${s.dailyGoal} XP</strong></label>
          <input id="set-goal" type="range" min="20" max="300" step="10" value="${s.dailyGoal}" style="width:100%;margin:8px 0 18px;" />
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary" id="set-save">💾 Save</button>
            <button class="btn btn-sm" id="set-backup">⬇ Export JSON</button>
            <button class="btn btn-danger btn-sm" id="set-reset">🗑️ Reset Progress</button>
          </div>
        </section>

        <section class="glass-card flex flex-col">
          <div class="flex justify-between items-center mb-2">
            <h2 class="section-title" style="margin:0;">🤖 AI Teacher</h2>
            <span class="tag tag-purple">Offline Helper</span>
          </div>
          <p class="xs dim mb-3">API keys are never placed in client JS. Wire a backend <code>/api/ai</code> endpoint for cloud LLMs, or use the built-in mentor right now!</p>
          <div id="ai-box" class="ai-chat-box mb-3"></div>
          <div class="flex flex-wrap gap-2 mb-2">
            <button class="btn btn-sm" data-aiq="Explain Flexbox">Flexbox</button>
            <button class="btn btn-sm" data-aiq="HTML h1 vs h2">HTML h1 vs h2</button>
            <button class="btn btn-sm" data-aiq="JS const vs let">JS const vs let</button>
            <button class="btn btn-sm" data-aiq="Python def">Python def</button>
          </div>
          <form id="ai-form" class="flex gap-2">
            <input id="ai-in" class="input" placeholder="Paste code or ask a programming question..." />
            <button class="btn btn-primary" type="submit">Send</button>
          </form>
        </section>
      </div>
    `;

    function drawAv() {
      document.getElementById("set-av").innerHTML = avatars.map((a) => `<button type="button" class="btn btn-sm ${picked === a ? "btn-primary" : ""}" style="font-size:1.25rem;padding:6px 10px;" data-av="${a}">${a}</button>`).join("");
      document.querySelectorAll("[data-av]").forEach((b) => b.addEventListener("click", () => { picked = b.getAttribute("data-av"); drawAv(); }));
    }
    drawAv();

    const gSlider = document.getElementById("set-goal");
    gSlider.addEventListener("input", () => { document.getElementById("set-gval").textContent = gSlider.value + " XP"; });
    document.getElementById("set-save").addEventListener("click", () => {
      mutateState((st) => { st.username = document.getElementById("set-name").value.trim() || "Student"; st.avatar = picked; st.dailyGoal = Number(gSlider.value); });
      toast("Settings saved!", "success");
      renderSidebar();
    });
    document.getElementById("set-backup").addEventListener("click", () => downloadText("ywa-backup.json", JSON.stringify(loadState(), null, 2)));
    document.getElementById("set-reset").addEventListener("click", () => { if (confirm("Reset all progress?")) { localStorage.removeItem(STORAGE_KEY); renderApp(); } });

    const aiBox = document.getElementById("ai-box");
    const pushMsg = (role, txt) => {
      const d = document.createElement("div");
      d.className = `ai-bubble ${role}`;
      d.textContent = txt;
      aiBox.appendChild(d);
      aiBox.scrollTop = aiBox.scrollHeight;
    };
    pushMsg("bot", "Salam! Ask me about HTML, CSS, Flexbox, JavaScript, Python, or paste code for a line-by-line explanation.");

    const reply = (q) => {
      const low = q.toLowerCase();
      if (low.includes("flexbox")) return "Flexbox (display: flex):\n• justify-content aligns along main axis\n• align-items aligns along cross axis\n• gap adds clean spacing between children.";
      if (low.includes("h1") || low.includes("h2")) return "HTML Headings:\n• Use ONE <h1> per page for the main title.\n• Use <h2> for main sections, <h3> for subsections.\n• Style sizes with CSS font-size, never by skipping heading tags!";
      if (low.includes("const") || low.includes("let")) return "JavaScript Variables:\n• const: default choice, cannot be reassigned.\n• let: use when value changes (scores, loops).\n• Avoid var because it ignores block scope.";
      if (low.includes("def") || low.includes("python")) return "Python Functions:\n  def greet(name):\n      return f'Salam {name}!'\nAlways end def with a colon (:) and indent 4 spaces.";
      if (low.includes("<") && low.includes(">")) return "Line-by-Line Code Breakdown:\n" + q.split("\n").map((l, i) => `Line ${i + 1}: ${l.trim()}`).join("\n");
      return "Try breaking the task into Inputs → Logic → Output, test it in the Code Playground, and check it with Auto Exercises!";
    };
    const send = (txt) => { if (!txt.trim()) return; pushMsg("user", txt); pushMsg("bot", reply(txt)); };
    document.getElementById("ai-form").addEventListener("submit", (e) => { e.preventDefault(); const inp = document.getElementById("ai-in"); send(inp.value); inp.value = ""; });
    root.querySelectorAll("[data-aiq]").forEach((b) => b.addEventListener("click", () => send(b.getAttribute("data-aiq"))));
  }

  function renderApp() {
    renderSidebar();
    const root = document.getElementById("ywa-view");
    if (!root) return;
    const views = {
      dashboard: renderDashboard,
      courses: renderCourses,
      lessons: renderLessons,
      editor: renderEditor,
      exercises: renderExercises,
      exams: renderExams,
      projects: renderProjects,
      profile: renderProfile,
      settings: renderSettings,
    };
    (views[uiState.page] || renderDashboard)(root);
  }

  // ===================================================================
  // 8. BOOTSTRAP
  // ===================================================================
  function init() {
    const hash = window.location.hash.replace("#", "");
    if (hash && ["dashboard", "courses", "lessons", "editor", "exercises", "exams", "projects", "profile", "settings"].includes(hash)) {
      uiState.page = hash;
    }
    document.getElementById("ywa-mobile-toggle")?.addEventListener("click", () => {
      document.getElementById("ywa-sidebar")?.classList.add("open");
      document.getElementById("ywa-overlay")?.classList.add("open");
    });
    document.getElementById("ywa-overlay")?.addEventListener("click", closeMobileDrawer);
    renderApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

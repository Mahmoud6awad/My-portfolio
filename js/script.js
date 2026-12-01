/**
 * ============================================================================
 * MAHMOUD MOHAMMED — PERSONAL PORTFOLIO SCRIPT
 * Stack: Pure Vanilla JavaScript (ES6+)
 * Author: Mahmoud Mohammed
 * Description: Modular, performant, accessible interactions and animations.
 * ============================================================================
 */

(function () {
  'use strict';

  let currentLanguage = 'en';
  let restartTypingAnimation = () => {};
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const pageTitle = document.title;

  const languageCopy = {
    en: {
      abbreviation: 'EN',
      targetLanguage: 'Arabic',
      typing: 'I am a Full Stack Developer (MERN)',
      theme: {
        switchToLight: 'Switch to light theme',
        switchToDark: 'Switch to dark theme'
      },
      form: {
        send: 'Send Message',
        sending: 'Sending Message...',
        invalid: 'Please fill in all required fields properly before submitting.',
        success: (name) => `Thank you, ${name}! Your message has been received (Demo mode). I will get back to you shortly.`
      },
      testimonialSlide: (number) => `Go to slide ${number}`
    },
    ar: {
      abbreviation: 'AR',
      targetLanguage: 'الإنجليزية',
      typing: 'أنا مطور Full Stack (MERN)',
      theme: {
        switchToLight: 'التبديل إلى الوضع الفاتح',
        switchToDark: 'التبديل إلى الوضع الداكن'
      },
      form: {
        send: 'إرسال الرسالة',
        sending: 'جارٍ إرسال الرسالة...',
        invalid: 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح قبل الإرسال.',
        success: (name) => `شكرًا لك يا ${name}! تم استلام رسالتك (وضع تجريبي). سأعود إليك قريبًا.`
      },
      testimonialSlide: (number) => `انتقل إلى الشهادة ${number}`,
      content: {
        '.nav-link': ['الرئيسية', 'نبذة عني', 'التعليم', 'الخبرة', 'المهارات', 'المشاريع', 'آراء العملاء', 'الخدمات', 'تواصل'],
        '.hero-greeting': ['مرحبًا، أنا'],
        '.hero-tagline': ['أنا طالب علوم حاسب ومطور Full Stack، لدي خبرة عملية في بناء تطبيقات ويب حديثة ومتجاوبة.'],
        '.hero-intro p': [
          'أعمل باستخدام JavaScript ولدي خبرة في Node.js وExpress.js وReact وAngular. كما أهتم بتطوير الواجهات الخلفية وواجهات RESTful API وقواعد البيانات والمصادقة وبناء تطبيقات ويب قابلة للتوسع.',
          'أواصل تطوير مهاراتي التقنية ومهارات حل المشكلات من خلال المشاريع العملية والتدريب، بما في ذلك تجربتي في المعهد القومي للاتصالات (NTI).',
          'أهتم بتطوير البرمجيات وأسعى دائمًا إلى التعلم وبناء حلول واقعية والنمو كمطور Full Stack محترف.'
        ],
        '.hero-actions .btn span': ['عرض مشاريعي', 'تواصل معي'],
        '.placeholder-badge': ['الملف الشخصي للمطور'],
        '.status-text': ['متاح للفرص المهنية'],
        '.about-content .section-tag': ['نبذة عني'],
        '.about-content .section-title': ['شغوف بالمعرفة، ومهتم ببناء أنظمة قابلة للتوسع'],
        '.about-bio': [
          'أنا <strong>مطور Full Stack</strong> شغوف وطالب علوم حاسب، أكرّس جهدي لبناء برمجيات ويب عالية الأداء تتمحور حول المستخدم. أمتلك خبرة قوية في تقنيات <strong>JavaScript</strong> الحديثة و<strong>Node.js</strong> و<strong>React</strong> و<strong>Angular</strong>، وأصمم تجارب رقمية متكاملة ومتينة. يتركز اهتمامي الهندسي على الأنظمة الخلفية القابلة للتوسع، و<strong>واجهات REST API</strong> عالية الكفاءة، وتصميم قواعد البيانات العلائقية وغير العلائقية، وأنماط المصادقة الموثوقة. أحرص على مواصلة <strong>حل المشكلات</strong> وكتابة <strong>برمجيات نظيفة</strong> سهلة الاختبار والصيانة، وأستمتع بحل التحديات الحاسوبية المعقدة.'
        ],
        '.about-stats-grid .stat-value': ['Full Stack', 'سنتان', '1+'],
        '.about-stats-grid .stat-label': ['التخصص', 'الخبرة', 'الجهات'],
        '.section-header .section-tag': [
          'الخلفية الأكاديمية',
          'محطات مهنية',
          'الكفاءات التقنية',
          'معرض الأعمال',
          'آراء الزملاء والعملاء',
          'ما أقدمه',
          'ابدأ محادثة'
        ],
        '.section-header .section-title': [
          'تعليمي',
          'خبرتي',
          'مهاراتي',
          'مشاريعي المميزة',
          'آراء العملاء',
          'خدماتي',
          'تواصل معي'
        ],
        '.section-header .section-subtitle': [
          'أساس نظري متين يجمع بينه وبين الممارسة العملية في هندسة البرمجيات.',
          'تدريب عملي مكثف، ودراسة أكاديمية، وتطوير مستمر في هندسة البرمجيات.',
          'مجموعة متوازنة من أدوات وتقنيات الواجهات الحديثة وهندسة الأنظمة الخلفية ومبادئ علوم الحاسب الأساسية.',
          'تطبيقات واقعية تُظهر بنية حديثة، وسير عمل متكاملًا، واهتمامًا بتجربة المستخدم.',
          'آراء المدرّبين والزملاء الهندسيين والمتعاونين حول تجربة العمل معًا.',
          'تقديم خبرات هندسية متكاملة تلبي معايير الويب الحديثة.',
          'سواء كان لديك مشروع قادم أو فرصة أو استفسار تقني، يسعدني تواصلك مباشرة.'
        ],
        '.education-degree': ['بكالوريوس علوم الحاسب'],
        '.education-institution': ['كلية الحاسبات والمعلومات — جامعة المنصورة'],
        '.education-grade-badge span': ['التقدير: 3.2 GPA'],
        '.education-description': [
          'خريج علوم حاسب بخلفية أكاديمية تشمل تطوير البرمجيات وأساسيات البرمجة وقواعد البيانات والخوارزميات وهياكل البيانات وتطوير الويب وحل المشكلات.'
        ],
        '.education-tag': [
          'هياكل البيانات والخوارزميات',
          'البرمجة كائنية التوجه (OOP)',
          'قواعد البيانات العلائقية (SQL)',
          'منهجيات هندسة البرمجيات',
          'بنية الويب وبروتوكولاته',
          'أنظمة التشغيل والشبكات'
        ],
        '#experience .timeline-title': [
          'تدريب تطوير Full Stack',
          'دراسة علوم الحاسب',
          '[المسمى الوظيفي]',
          '[المسمى الوظيفي]'
        ],
        '#experience .timeline-org': [
          'المعهد القومي للاتصالات (NTI)',
          'كلية الحاسبات والمعلومات',
          '[اسم الشركة]',
          '[اسم الشركة]'
        ],
        '#experience .timeline-date': [
          'تدريب مهني',
          'خبرة أكاديمية',
          '[التاريخ]',
          '[التاريخ]'
        ],
        '#experience .timeline-description': [
          'تدريب عملي يركز على تطوير الويب الحديث وJavaScript وتطوير الأنظمة الخلفية وواجهات API وقواعد البيانات وبناء تطبيقات Full Stack.',
          'خبرة أكاديمية تشمل البرمجة والخوارزميات وهياكل البيانات وقواعد البيانات وهندسة البرمجيات وتطوير الويب وحل المشكلات.',
          '[أضف مسؤولياتك ومساهماتك وإنجازاتك والميزات التي نفذتها خلال هذا الدور.]',
          '[أضف مسؤولياتك ومساهماتك وإنجازاتك والميزات التي نفذتها خلال هذا الدور.]'
        ],
        '#experience .timeline-item:nth-child(n+3) .tech-badge': [
          '[تقنية 1]', '[تقنية 2]', '[تقنية 3]',
          '[تقنية 1]', '[تقنية 2]', '[تقنية 3]'
        ],
        '#skills .skill-name': [
          'HTML5', 'CSS3', 'JavaScript', 'React', 'React Native', 'Node.js', 'Express.js', 'Git', 'GitHub',
          'قواعد البيانات (SQL وNoSQL)', 'البرمجة كائنية التوجه (OOP)', 'واجهات REST API',
          'البرمجة النظيفة', 'حل المشكلات', 'التصميم المتجاوب', 'المصادقة (JWT / Sessions)'
        ],
        '#skills .level-tag': [
          'متقدم', 'متقدم', 'متقدم', 'متمكن', 'متمكن', 'متقدم', 'متقدم', 'متقدم',
          'متقدم', 'متمكن', 'مبدأ أساسي', 'متقدم', 'معيار أساسي', 'متقدم', 'متقدم', 'متمكن'
        ],
        '#projects .project-title': [
          'تطبيق محفظتي بـ React',
          'تسجيل الدخول',
          'نظام Netflix',
          'VisitorTracker',
          'المتجر',
          'لوحة تحكم Deshmin'
        ],
        '#projects .project-description': [
          'محفظة شخصية حديثة مبنية باستخدام React، تتميز بتصميم متجاوب وواجهة تفاعلية ورسوم متحركة سلسة وأقسام منظمة لعرض المهارات والمشاريع والخبرات والإنجازات المهنية.',
          'تطبيق ويب آمن للمصادقة مبني باستخدام React وNode.js، يتيح تسجيل المستخدمين وتسجيل الدخول والخروج والمسارات المحمية والتحقق من النماذج والمصادقة المعتمدة على الرموز وواجهة حديثة متجاوبة.',
          'نظام خلفي متين مستوحى من Netflix، يضم REST API ومصادقة آمنة وإدارة للأفلام والمستخدمين وتكاملًا مع قواعد البيانات واستعلامات متقدمة وبنية خادمة قابلة للتوسع.',
          'نظام خلفي لتتبع الزوار يراقب نشاط الروابط ويلتقط معلومات الزوار ويسجل سجل الوصول ويعرض البيانات المنظمة عبر REST API آمنة.',
          'تطبيق تجارة إلكترونية متكامل لإدارة المنتجات ومصادقة المستخدمين وسلة التسوق ومعالجة الطلبات وواجهات REST API آمنة وتكامل قواعد البيانات وواجهة حديثة متجاوبة.',
          'لوحة تحكم إدارية حديثة لإدارة الموظفين وعمليات CRUD وعرض البيانات وتصميمات متجاوبة ومكونات تفاعلية وواجهة منظمة لإدارة الأنظمة بكفاءة.'
        ],
        '#projects .project-placeholder-text': ['المتجر', '[لوحة التحكم]'],
        '#projects .project-link-btn span': ['عرض المشروع على GitHub', 'عرض المشروع على GitHub', 'عرض المشروع على GitHub', 'عرض المشروع على GitHub', 'عرض المشروع على GitHub', 'عرض المشروع على GitHub'],
        '#testimonials .testimonial-quote': [
          '«أظهر محمود مرونة تقنية استثنائية خلال عملنا في هندسة البرمجيات. قدرته على فهم المتطلبات وتصميم واجهات API نظيفة وحل مشكلات البرمجة المعقدة متميزة.»',
          '«كان التعاون مع محمود في تطبيقات الويب تجربة سلسة. يكتب شيفرة نظيفة وسهلة الصيانة بانضباط كبير، ويبادر باستمرار خلال كل مرحلة من العمل.»',
          '«يمتلك محمود فهمًا قويًا لمفاهيم الواجهات الأمامية والخلفية. تفانيه في التعلم وبناء حلول جاهزة للإنتاج يجعله عضوًا قيّمًا في الفريق.»'
        ],
        '#testimonials .author-name': ['[اسم الشخص 01]', '[اسم الشخص 02]', '[اسم الشخص 03]'],
        '#testimonials .author-role': [
          '[المنصب / المدرّب / القائد التقني]',
          '[المنصب / مهندس برمجيات أول]',
          '[المنصب / مدير المشروع / زميل]'
        ],
        '#services .service-title': [
          'تطوير الواجهات الأمامية',
          'تطوير الأنظمة الخلفية',
          'تطوير Full Stack',
          'تصميم ويب متجاوب',
          'تطوير واجهات API',
          'تحسين المواقع'
        ],
        '#services .service-description': [
          'بناء واجهات مستخدم حديثة ومتجاوبة.',
          'بناء أنظمة خلفية قابلة للتوسع وواجهات RESTful API.',
          'تطوير تطبيقات ويب متكاملة من الواجهة الأمامية إلى الخلفية.',
          'إنشاء مواقع تعمل على الحاسوب والأجهزة اللوحية والهواتف.',
          'تصميم واجهات RESTful API ودمجها.',
          'تحسين الأداء والبنية والتجاوب وتجربة المستخدم.'
        ],
        '#contact .contact-method-title': ['واتساب', 'البريد الإلكتروني', 'الموقع'],
        '#contact .contact-info-panel .contact-card-item:nth-child(3) .contact-link-value': ['المنصورة / القاهرة، مصر'],
        '#contact .form-label': ['الاسم الكامل', 'البريد الإلكتروني', 'الموضوع', 'الرسالة'],
        '#contact .form-error-msg': [
          'يرجى إدخال اسمك الكامل.',
          'يرجى إدخال عنوان بريد إلكتروني صالح.',
          'يرجى تحديد موضوع الرسالة.',
          'يرجى كتابة رسالتك (10 أحرف على الأقل).'
        ],
        '#contact-submit-btn span': ['إرسال الرسالة'],
        '.footer-role': ['طالب علوم حاسب ومطور Full Stack'],
        '.copyright-text': ['© 2026 محمود محمد. جميع الحقوق محفوظة.'],
        '.back-to-top-btn span': ['العودة إلى الأعلى']
      },
      attributes: {
        '.nav-brand': { 'aria-label': ['الصفحة الرئيسية لمحفظة محمود محمد'] },
        '#nav-menu': { 'aria-label': ['القائمة الرئيسية'] },
        '#hamburger-btn': { 'aria-label': ['تبديل قائمة التنقل'] },
        '#slider-prev': { 'aria-label': ['الشهادة السابقة'] },
        '#slider-next': { 'aria-label': ['الشهادة التالية'] },
        '#slider-dots': { 'aria-label': ['التنقل بين الشهادات'] },
        '#projects .project-link-btn': {
          'aria-label': [
            'عرض الشيفرة المصدرية للمشروع 01 على GitHub',
            'عرض الشيفرة المصدرية للمشروع 02 على GitHub',
            'عرض الشيفرة المصدرية للمشروع 03 على GitHub',
            'عرض الشيفرة المصدرية للمشروع 04 على GitHub',
            'عرض الشيفرة المصدرية للمشروع 05 على GitHub',
            'عرض الشيفرة المصدرية للمشروع 06 على GitHub'
          ]
        },
        '#projects .project-image-content img': {
          alt: ['صورة المشروع الأول', 'تطبيق تسجيل الدخول', 'نظام Netflix', 'VisitorTracker', 'المتجر', 'لوحة تحكم Deshmin']
        },
        '#contact .form-input': {
          placeholder: ['اسمك...', 'your.email@example.com', 'استفسار عن مشروع / تعاون...']
        },
        '#contact .form-textarea': { placeholder: ['أخبرني عن مشروعك أو استفسارك...'] },
        '#contact .contact-card-item:nth-child(1) .contact-link-value': { 'aria-label': ['تواصل عبر واتساب'] },
        '#contact .contact-card-item:nth-child(2) .contact-link-value': { 'aria-label': ['إرسال بريد إلكتروني عبر Gmail'] },
        '.footer-social-links': { 'aria-label': ['روابط التواصل الاجتماعي'] },
        '.social-link': {
          'aria-label': ['ملف GitHub الشخصي', 'رسالة عبر واتساب', 'إرسال بريد إلكتروني'],
          title: ['GitHub', 'WhatsApp', 'البريد الإلكتروني']
        },
        '.back-to-top-btn': { 'aria-label': ['العودة إلى أعلى الصفحة'] }
      }
    }
  };

  // Wait for DOM to be fully loaded
  document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initTheme();
    initTypingAnimation();
    initNavbar();
    initActiveNav();
    initScrollReveal();
    initMouseInteraction();
    initTestimonialSlider();
    initContactForm();
    initSmoothScroll();
  });

  function initLanguage() {
    const languageToggleBtn = document.getElementById('language-toggle-btn');
    const savedLanguage = localStorage.getItem('portfolio-language');
    currentLanguage = savedLanguage === 'ar' ? 'ar' : 'en';
    applyLanguage(currentLanguage);

    if (languageToggleBtn) {
      languageToggleBtn.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
        localStorage.setItem('portfolio-language', currentLanguage);
        applyLanguage(currentLanguage);
      });
    }
  }

  function applyLanguage(language) {
    const root = document.documentElement;
    const languageToggleBtn = document.getElementById('language-toggle-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const copy = languageCopy[language];
    const isArabic = language === 'ar';

    root.setAttribute('lang', language);
    root.setAttribute('dir', isArabic ? 'rtl' : 'ltr');

    Object.entries(languageCopy.ar.content).forEach(([selector, values]) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element, index) => {
        if (!originalText.has(element)) {
          originalText.set(element, element.innerHTML);
        }
        if (isArabic && values[index] !== undefined) {
          element.innerHTML = values[index];
        } else if (!isArabic) {
          element.innerHTML = originalText.get(element);
        }
      });
    });

    Object.entries(languageCopy.ar.attributes).forEach(([selector, attributes]) => {
      const elements = document.querySelectorAll(selector);
      Object.entries(attributes).forEach(([attribute, values]) => {
        elements.forEach((element, index) => {
          let originals = originalAttributes.get(element);
          if (!originals) {
            originals = {};
            originalAttributes.set(element, originals);
          }
          if (!Object.prototype.hasOwnProperty.call(originals, attribute)) {
            originals[attribute] = element.getAttribute(attribute);
          }
          if (isArabic && values[index] !== undefined) {
            element.setAttribute(attribute, values[index]);
          } else if (!isArabic) {
            element.setAttribute(attribute, originals[attribute]);
          }
        });
      });
    });

    if (languageToggleBtn) {
      languageToggleBtn.textContent = copy.abbreviation;
      const switchLabel = isArabic
        ? `التبديل إلى ${copy.targetLanguage}`
        : `Switch language to ${copy.targetLanguage}`;
      languageToggleBtn.setAttribute('aria-label', switchLabel);
      languageToggleBtn.setAttribute('title', switchLabel);
    }
    if (themeToggleBtn) {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const themeLabel = isDark ? copy.theme.switchToLight : copy.theme.switchToDark;
      themeToggleBtn.setAttribute('aria-label', themeLabel);
      themeToggleBtn.setAttribute('title', themeLabel);
    }
    document.title = isArabic ? 'محمود محمد | مطور Full Stack' : pageTitle;
    const typingText = document.getElementById('hero-typing-text');
    if (typingText) {
      typingText.setAttribute('aria-label', copy.typing);
    }

    document.querySelectorAll('.slider-dot').forEach((dot, index) => {
      dot.setAttribute('aria-label', copy.testimonialSlide(index + 1));
    });

    const feedbackBox = document.getElementById('form-feedback');
    if (feedbackBox && feedbackBox.dataset.messageType) {
      const feedbackText = feedbackBox.querySelector('span');
      if (feedbackText) {
        feedbackText.textContent = feedbackBox.dataset.messageType === 'success'
          ? copy.form.success(feedbackBox.dataset.customerName || '')
          : copy.form.invalid;
      }
    }

    const submitBtn = document.getElementById('contact-submit-btn');
    if (submitBtn) {
      const submitLabel = submitBtn.querySelector('span');
      if (submitLabel) {
        submitLabel.textContent = submitBtn.disabled ? copy.form.sending : copy.form.send;
      }
    }

    restartTypingAnimation();
  }

  function initTypingAnimation() {
    const typingText = document.getElementById('hero-typing-text');
    if (!typingText) return;

    let timerId = null;
    let animationId = 0;

    restartTypingAnimation = () => {
      window.clearTimeout(timerId);
      animationId += 1;
      const currentAnimation = animationId;
      const characters = Array.from(languageCopy[currentLanguage].typing);
      let characterIndex = 0;
      typingText.textContent = '';

      const typeNextCharacter = () => {
        if (currentAnimation !== animationId) return;
        if (characterIndex < characters.length) {
          characterIndex += 1;
          typingText.textContent = characters.slice(0, characterIndex).join('');
          timerId = window.setTimeout(typeNextCharacter, 75);
          return;
        }
        timerId = window.setTimeout(deleteNextCharacter, 1400);
      };

      const deleteNextCharacter = () => {
        if (currentAnimation !== animationId) return;
        if (characterIndex > 0) {
          characterIndex -= 1;
          typingText.textContent = characters.slice(0, characterIndex).join('');
          timerId = window.setTimeout(deleteNextCharacter, 42);
          return;
        }
        timerId = window.setTimeout(typeNextCharacter, 450);
      };

      typeNextCharacter();
    };

    restartTypingAnimation();
  }

  /* ==========================================================================
     1. THEME MANAGEMENT (Dark / Light Mode & LocalStorage)
     ========================================================================== */
  function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const root = document.documentElement;

    // Check LocalStorage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Determine initial theme (Default to dark if no saved preference)
    let currentTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'dark');
    applyTheme(currentTheme);

    // Toggle click handler
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
        localStorage.setItem('portfolio-theme', currentTheme);
      });
    }

    // Function to apply theme attribute & ARIA
    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      if (themeToggleBtn) {
        const isDark = theme === 'dark';
        const themeLabel = isDark
          ? languageCopy[currentLanguage].theme.switchToLight
          : languageCopy[currentLanguage].theme.switchToDark;
        themeToggleBtn.setAttribute('aria-label', themeLabel);
        themeToggleBtn.setAttribute('title', themeLabel);
      }
    }

    // Listen for OS system theme changes if user has not manually set a preference
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('portfolio-theme')) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  /* ==========================================================================
     2. NAVBAR SCROLL EFFECT & MOBILE NAVIGATION
     ========================================================================== */
  function initNavbar() {
    const header = document.getElementById('site-header');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky / Scrolled Navbar visual change
    const handleScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('nav-scrolled');
      } else {
        header.classList.remove('nav-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    // Mobile Hamburger Toggle
    if (hamburgerBtn && navMenu) {
      const toggleMenu = (open) => {
        const isOpen = open !== undefined ? open : !navMenu.classList.contains('is-open');
        navMenu.classList.toggle('is-open', isOpen);
        hamburgerBtn.classList.toggle('is-active', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', isOpen.toString());

        // Prevent body scroll when menu is open on mobile
        document.body.style.overflow = isOpen && window.innerWidth <= 768 ? 'hidden' : '';
      };

      hamburgerBtn.addEventListener('click', () => toggleMenu());

      // Close menu when a navigation link is clicked
      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          if (navMenu.classList.contains('is-open')) {
            toggleMenu(false);
          }
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (
          navMenu.classList.contains('is-open') &&
          !navMenu.contains(e.target) &&
          !hamburgerBtn.contains(e.target)
        ) {
          toggleMenu(false);
        }
      });

      // Close menu on ESC key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
          toggleMenu(false);
        }
      });

      // Reset body overflow on window resize
      window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('is-open')) {
          toggleMenu(false);
        }
      });
    }
  }

  /* ==========================================================================
     3. ACTIVE NAVIGATION LINK TRACKING (IntersectionObserver)
     ========================================================================== */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
          }
        });

        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
          }
        });
      }, { passive: true });
      return;
    }

    // Modern IntersectionObserver implementation
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ==========================================================================
     4. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ========================================================================== */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right');

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target); // Reveal only once for performance
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ==========================================================================
     5. MOUSE INTERACTION & BACKGROUND PARALLAX
     ========================================================================== */
  function initMouseInteraction() {
    // Only apply on non-touch devices with fine pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const blob1 = document.getElementById('blob1');
    const blob2 = document.getElementById('blob2');
    const blob3 = document.getElementById('blob3');
    const heroCard = document.getElementById('hero-profile-container');

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let isTicking = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

      if (!isTicking) {
        requestAnimationFrame(updatePositions);
        isTicking = true;
      }
    }, { passive: true });

    function updatePositions() {
      // Smooth interpolation (lerp)
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      // Subtle parallax shifts
      if (blob1) blob1.style.transform = `translate3d(${currentX * -35}px, ${currentY * -35}px, 0)`;
      if (blob2) blob2.style.transform = `translate3d(${currentX * 45}px, ${currentY * 45}px, 0)`;
      if (blob3) blob3.style.transform = `translate3d(${currentX * -25}px, ${currentY * 25}px, 0)`;

      // Subtle 3D tilt on hero profile card
      if (heroCard && window.scrollY < 600) {
        heroCard.style.transform = `perspective(1000px) rotateY(${currentX * 4}deg) rotateX(${currentY * -4}deg)`;
      }

      if (Math.abs(mouseX - currentX) > 0.001 || Math.abs(mouseY - currentY) > 0.001) {
        requestAnimationFrame(updatePositions);
      } else {
        isTicking = false;
      }
    }
  }

  /* ==========================================================================
     6. TESTIMONIALS SLIDER / CAROUSEL (Vanilla JS)
     ========================================================================== */
  function initTestimonialSlider() {
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');

    if (!track) return;

    const slides = Array.from(track.children);
    const slideCount = slides.length;
    let currentIndex = 0;
    let autoSlideTimer = null;
    let touchStartX = 0;
    let touchEndX = 0;

    // Generate dynamic indicator dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('type', 'button');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', languageCopy[currentLanguage].testimonialSlide(index + 1));
        dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          goToSlide(index);
          resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

    function updateSlider() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      // Update dots
      dots.forEach((dot, index) => {
        const isActive = index === currentIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    function goToSlide(index) {
      currentIndex = (index + slideCount) % slideCount;
      updateSlider();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    // Button event listeners
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
      });
    }

    // Autoplay logic (every 6 seconds)
    function startAutoSlide() {
      stopAutoSlide();
      autoSlideTimer = setInterval(() => {
        nextSlide();
      }, 6000);
    }

    function stopAutoSlide() {
      if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    }

    function resetAutoSlide() {
      stopAutoSlide();
      startAutoSlide();
    }

    // Pause on hover
    const sliderWrapper = track.closest('.testimonials-slider-container');
    if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', stopAutoSlide);
      sliderWrapper.addEventListener('mouseleave', startAutoSlide);
    }

    // Pause when tab is not active
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoSlide();
      } else {
        startAutoSlide();
      }
    });

    // Touch & Swipe gestures for mobile
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoSlide();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoSlide();
    }, { passive: true });

    function handleSwipe() {
      const threshold = 40;
      if (touchStartX - touchEndX > threshold) {
        nextSlide(); // Swiped left -> next
      } else if (touchEndX - touchStartX > threshold) {
        prevSlide(); // Swiped right -> prev
      }
    }

    // Initialize first state and start timer
    updateSlider();
    startAutoSlide();
  }

  /* ==========================================================================
     7. CONTACT FORM VALIDATION & SUBMISSION HANDLER
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const feedbackBox = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('contact-submit-btn');

    // Validation helper
    const validateEmail = (email) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(String(email).toLowerCase());
    };

    const setGroupState = (input, isValid) => {
      const group = input.closest('.form-group');
      if (group) {
        if (isValid) {
          group.classList.remove('has-error');
        } else {
          group.classList.add('has-error');
        }
      }
      return isValid;
    };

    const showFeedback = (type, message) => {
      const icon = type === 'success'
        ? '<svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>'
        : '<svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>';
      feedbackBox.className = `form-feedback ${type === 'success' ? 'success' : 'error'}`;
      feedbackBox.dataset.messageType = type;
      feedbackBox.innerHTML = `${icon}<span></span>`;
      feedbackBox.querySelector('span').textContent = message;
    };

    // Live validation on blur & input
    nameInput.addEventListener('blur', () => setGroupState(nameInput, nameInput.value.trim().length > 0));
    emailInput.addEventListener('blur', () => setGroupState(emailInput, validateEmail(emailInput.value.trim())));
    subjectInput.addEventListener('blur', () => setGroupState(subjectInput, subjectInput.value.trim().length > 0));
    messageInput.addEventListener('blur', () => setGroupState(messageInput, messageInput.value.trim().length >= 10));

    // Form submit listener
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = setGroupState(nameInput, nameInput.value.trim().length > 0);
      const isEmailValid = setGroupState(emailInput, validateEmail(emailInput.value.trim()));
      const isSubjectValid = setGroupState(subjectInput, subjectInput.value.trim().length > 0);
      const isMessageValid = setGroupState(messageInput, messageInput.value.trim().length >= 10);

      const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

      if (!isFormValid) {
        feedbackBox.dataset.customerName = '';
        showFeedback('invalid', languageCopy[currentLanguage].form.invalid);
        return;
      }

      /* ======================================================================
         CONNECT YOUR EMAIL SERVICE / BACKEND HERE:
         This is a static frontend project with client-side validation.
         To send real emails from this form, you can easily plug in:
         
         Option A: EmailJS (https://www.emailjs.com/)
           emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
             from_name: nameInput.value,
             from_email: emailInput.value,
             subject: subjectInput.value,
             message: messageInput.value
           }).then(...);
           
         Option B: Formspree (https://formspree.io/)
           fetch("https://formspree.io/f/YOUR_FORM_ID", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({ ... })
           }).then(...);
           
         Option C: Your Node.js / Express backend endpoint
           fetch("/api/contact", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({ ... })
           }).then(...);
         ====================================================================== */

      // Simulation of successful transmission
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = languageCopy[currentLanguage].form.sending;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = languageCopy[currentLanguage].form.send;
        const customerName = nameInput.value.trim();
        feedbackBox.dataset.customerName = customerName;
        showFeedback('success', languageCopy[currentLanguage].form.success(customerName));

        // Clear input values
        form.reset();

        // Clear feedback after 7 seconds
        setTimeout(() => {
          feedbackBox.className = 'form-feedback';
          feedbackBox.innerHTML = '';
          delete feedbackBox.dataset.messageType;
          delete feedbackBox.dataset.customerName;
        }, 7000);
      }, 700);
    });
  }

  /* ==========================================================================
     8. SMOOTH SCROLLING ENHANCEMENT
     ========================================================================== */
  function initSmoothScroll() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach((link) => {
      link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const navbarHeight = document.getElementById('site-header')?.offsetHeight || 78;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - (navbarHeight - 4);

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Set focus for accessibility without visible outline jump
          targetElement.setAttribute('tabindex', '-1');
          targetElement.focus({ preventScroll: true });
        }
      });
    });
  }

})();

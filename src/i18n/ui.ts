import cvData from './cvData.json';
import { Locale, UiTranslation } from './types';

export const uiTranslations: Record<Locale, UiTranslation> = {
  en: {
    locale: 'en',
    languageName: 'English',
    shortCode: 'EN',
    meta: {
      htmlLang: 'en',
      ogLocale: 'en_US',
      homeTitle: 'Asliddin Choriyev — Junior Software Developer',
      cvTitle: 'CV — Asliddin Choriyev | Junior Software Developer',
      notFoundTitle: '404 — Page Not Found | Asliddin Choriyev',
      description:
        'Portfolio and CV of Asliddin Choriyev, Junior Software Developer in Uzbekistan. Developing practical software applications across web, mobile, and automation by combining programming fundamentals with AI-assisted development.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      backToTopAria: 'Asliddin Choriyev — Back to top',
      logoAlt: 'Asliddin Choriyev logo',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      languageSwitcherAria: 'Select website language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      items: {
        projects: 'Projects',
        skills: 'Skills',
        about: 'About',
        education: 'Education',
        cv: 'CV',
        contact: 'Contact',
      },
      cta: 'Contact',
    },
    hero: {
      location: 'Uzbekistan',
      role: 'Junior Software Developer',
      name: 'Asliddin Choriyev',
      headlinePrefix: 'Junior Software',
      headlineAccent: 'Developer',
      supportingText:
        'Developing practical software applications across web, mobile, and automation. I combine programming fundamentals with AI-assisted development to turn ideas into functional software.',
      viewProjectsCta: 'View projects',
      viewCvCta: 'View CV',
      contactCta: 'Contact me',
      featuredLabel: 'Featured projects',
      featuredTabsAria: 'Preview featured projects',
      projectDetailsLink: 'Project details',
      githubLink: 'GitHub',
      liveDemoLink: 'Live demo',
      spotlightItems: [
        {
          id: 'web',
          tabLabel: '01 · Web App',
          shortTabLabel: '01 · Web',
          systemName: 'Business Worlds — Retail Business Simulation',
          summary:
            'Interactive retail management simulation built with React, TypeScript, and Vite.',
          status: 'Fully working',
          specs: [
            'Multi-round pricing, inventory, operations, and market-event decisions',
            'React dashboards for financial outcomes and performance metrics',
            'Browser save and load support for resuming sessions',
          ],
          slug: 'business-worlds-turnaround-sim',
          repoUrl: 'https://github.com/Asliddin-Choriyev/Business-Worlds',
        },
        {
          id: 'mobile',
          tabLabel: '02 · Mobile App',
          shortTabLabel: '02 · Mobile',
          systemName: 'DayOS Mobile — Personal Daily Planner',
          summary:
            'Personal daily planner installed and used on my Android phone.',
          status: 'Fully working',
          specs: [
            'Today, Week, Focus, Prayer, and Settings screens with local storage',
            'Daily tasks, weekly goals, class timetable, and focus timer',
            'Prayer times for 12 Uzbekistan cities with local notifications',
          ],
          slug: 'dayos-student-planner-mobile',
        },
        {
          id: 'bot',
          tabLabel: '03 · Automation',
          shortTabLabel: '03 · Bot',
          systemName: 'QuizBot — Timed Telegram Quiz Bot',
          summary:
            'Telegram bot for individual timed quizzes, question imports, and result exports.',
          status: 'Fully working',
          specs: [
            'Timed multiple-choice quizzes with post-test mistake review',
            'Validated Excel and CSV question bank imports',
            'Admin access controls and Excel score exports',
          ],
          slug: 'quizbot-telegram-assessment-bot',
          repoUrl: 'https://github.com/Asliddin-Choriyev/quizbot',
        },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle:
        "Eight projects across web, mobile, Telegram automation, and AI-related applications, with each project's current development status clearly stated.",
      filterAria: 'Filter projects by category',
      allFilter: 'All',
      noCategoryTitle: 'No projects in this category',
      noCategoryBody: 'Select another category above to view all projects.',
      viewsCount: (count) => `${count} screens`,
      detailsButton: 'Details',
      githubLabel: 'GitHub',
      githubRepoLabel: 'GitHub repository',
      liveDemoLabel: 'Live demo',
      categories: {
        'Web & Full-Stack': 'Web',
        'Mobile · React Native': 'Mobile',
        'Python & Telegram Bots': 'Telegram & Automation',
        'Backend & Applied AI': 'AI & Data',
      },
      statuses: {
        'Fully working': 'Fully working',
        'Partially working': 'Partially working',
        'In development': 'In development',
        'Live Deployment': 'Live demo',
        'MVP · Active Development': 'Partially working',
        'Active Development': 'In development',
        'Prototype · Config Required': 'Partially working',
        'Personal App · In Use': 'Fully working',
        'Local / Unpublished': 'Local project',
        'Pending Approval': 'Fully working',
        'UI Build · Static': 'Static UI',
        'Experiment · Prototype': 'Prototype',
        Completed: 'Fully working',
        Archived: 'Archived',
      },
      unpublishedLabels: {
        pendingPermission: 'Private repo · Pending university permission',
        personalPhoneApp: 'Installed on Android phone · Private source',
        localUnpublished: 'Local project · Not on GitHub',
      },
      modal: {
        notFoundTitle: 'Project not found',
        notFoundBodyPrefix: 'No public project matches',
        notFoundBodySuffix: 'in this portfolio.',
        backToProjects: 'Back to projects',
        closeAria: 'Close project details',
        screenshotsHeading: 'Screenshots',
        expandButton: 'Enlarge',
        expandAria: 'Open full-size screenshot',
        zoomAria: 'Open full-size screenshot',
        prevButton: 'Prev',
        prevAria: 'Previous screenshot',
        nextButton: 'Next',
        nextAria: 'Next screenshot',
        closeLightboxButton: 'Close',
        closeLightboxAria: 'Close full-size screenshot',
        fullSizeAriaSuffix: 'screenshot preview',
        viewFallback: (index) => `Screen ${index}`,
        selectScreenshotAria: (index, alt) => `View screenshot ${index}: ${alt}`,
        devices: {
          Desktop: 'Desktop',
          Tablet: 'Tablet',
          Mobile: 'Mobile',
          Overview: 'Overview',
        },
        whatIBuiltHeading: 'Implementation',
        statusAndNotesHeading: 'Status',
        technologiesHeading: 'Technologies',
      },
    },
    skills: {
      title: 'Technical skills',
      subtitle:
        'Technologies I work with, separating independent development, personal repository tools, and documentation-assisted experience.',
      keyAria: 'Skill level guide',
      levelLabels: {
        'Independent Development': 'Independent',
        'Development Tools': 'Development tools',
        'Documentation-Assisted': 'Documentation-assisted',
        'Foundational Knowledge': 'Foundational',
      },
      levelDescriptions: {
        'Independent Development': 'build and debug on my own',
        'Development Tools': 'personal project repositories',
        'Documentation-Assisted': 'used with official documentation',
        'Foundational Knowledge': 'basic familiarity',
      },
      groups: [
        {
          id: 'frontend',
          title: 'Frontend development',
          level: 'Independent Development',
          technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
          description:
            'Creating React applications from scratch, building reusable components, managing props and state, implementing routing, and developing responsive interfaces.',
        },
        {
          id: 'python',
          title: 'Python scripting',
          level: 'Independent Development',
          technologies: ['Python'],
          description:
            'Writing scripts and functions, working with lists, dictionaries, and files, using libraries, and debugging code.',
        },
        {
          id: 'algorithms',
          title: 'Algorithmic problem-solving',
          level: 'Independent Development',
          technologies: ['C++'],
          description: 'Solving programming and algorithmic problems using C++.',
        },
        {
          id: 'tools',
          title: 'Development tools',
          level: 'Development Tools',
          technologies: ['Git', 'GitHub'],
          description:
            'Creating GitHub repositories and independently uploading and maintaining personal projects.',
        },
        {
          id: 'doc-assisted',
          title: 'Documentation-assisted technologies',
          level: 'Documentation-Assisted',
          technologies: ['TypeScript', 'REST API requests', 'aiogram'],
          description:
            'Applying these technologies with the help of official documentation and AI assistance when needed.',
          notes: [
            {
              label: 'TypeScript',
              detail: 'Basic component prop types and data interfaces.',
            },
            {
              label: 'REST APIs',
              detail:
                'Working with returned JSON data in React; consulting documentation when implementing requests.',
            },
            {
              label: 'aiogram',
              detail:
                'Working with handlers, menus, and bot updates with documentation and AI assistance.',
            },
          ],
        },
      ],
      aiApproach: {
        tag: 'Development approach',
        title: 'AI-assisted development',
        description:
          'Using AI coding agents to explore unfamiliar technologies, troubleshoot implementation challenges, and accelerate development across web, mobile, and automation projects.',
      },
    },
    about: {
      title: 'What I build',
      bio: [
        'I build practical software for specific needs, including web applications, Android utilities, Telegram bots, automation tools, and interactive simulations.',
        'My independent coding foundation is in JavaScript, React, HTML, CSS, Python scripting, and C++ problem-solving. I also use AI coding agents to explore unfamiliar technologies and work through implementation challenges. I distinguish clearly between what I can implement independently and what I approach with documentation or AI assistance.',
      ],
      focusAreas: [
        {
          title: 'Across platforms',
          detail:
            'Working on web, mobile, and automation projects, choosing the format that best fits the problem.',
        },
        {
          title: 'Practical problem-solving',
          detail:
            'Building applications around real use cases rather than creating software solely to demonstrate a technology.',
        },
        {
          title: 'Honest about my process',
          detail:
            'Combining independent programming skills with documentation and AI assistance while being transparent about my actual capabilities.',
        },
      ],
      cvCallout: {
        eyebrow: 'CV',
        title: 'Curriculum Vitae (EN · UZ · RU)',
        description:
          'View my CV on the website or download a formatted PDF version in English, Uzbek, or Russian.',
        openCvButton: 'View CV',
        downloadPdfLabel: 'Download PDF (EN)',
      },
    },
    education: {
      title: 'Education',
      institution: 'University of Digital Economics and Agrotechnologies (UDEA), Uzbekistan',
      programmeLabel: 'Programme',
      major: 'IT for Business',
      stageLabel: 'Current stage',
      stage: 'Foundation in Digital Technologies — Year 1',
      collaborationLabel: 'Academic collaboration',
      collaboration: 'Coventry University, United Kingdom',
      formatLabel: 'Format & language',
      formatAndLanguage: 'Full-time · English',
      location: 'Uzbekistan',
    },
    contact: {
      title: "Let's connect",
      subtitle:
        'Open to software development opportunities, internships, and collaborations across web, mobile, and automation.',
      sendEmailButton: 'Send email',
      copyEmailAria: 'Copy email address',
      copiedLabel: 'Copied',
      openCvButton: 'View CV',
      profilesHeading: 'Contact links',
      socialLabels: {
        Email: 'Email',
        Phone: 'Phone',
        GitHub: 'GitHub',
        Telegram: 'Telegram',
      },
      form: {
        heading: 'Send a message',
        helperNote:
          'Sends your message directly to my email inbox from this page — no email app needed.',
        nameLabel: 'Your name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Your email',
        emailPlaceholder: 'name@example.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Write a short note about the opportunity or project...',
        submitButton: 'Send message',
        sendingButton: 'Sending...',
        resetButton: 'Clear form',
        successMessage:
          'Message sent — thank you! I will reply to your email soon.',
        activationMessage:
          'A one-time activation email has been sent to asliddinchoriyev0828@gmail.com. Click "Activate Form" in that email once, and all messages will arrive directly.',
        errorMessage:
          'Could not send the message right now. Please try again or email asliddinchoriyev0828@gmail.com directly.',
        errors: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please enter a message.',
          messageTooShort: 'Please write at least 10 characters.',
        },
      },
    },
    footer: {
      location: 'Uzbekistan',
      links: {
        projects: 'Projects',
        skills: 'Skills',
        about: 'About',
        cv: 'CV',
        contact: 'Contact',
        top: 'Top',
      },
    },
    cv: cvData.locales.en,
    notFound: {
      eyebrow: '404',
      title: 'Page not found',
      description: 'The link you opened does not match an active page on this portfolio.',
      backHomeButton: 'Back to homepage',
      viewProjectsButton: 'View projects',
      viewCvButton: 'View CV',
    },
  },

  uz: {
    locale: 'uz',
    languageName: 'O‘zbekcha',
    shortCode: 'UZ',
    meta: {
      htmlLang: 'uz',
      ogLocale: 'uz_UZ',
      homeTitle: 'Asliddin Choriyev — Junior Software Developer',
      cvTitle: 'CV — Asliddin Choriyev | Junior Software Developer',
      notFoundTitle: '404 — Sahifa topilmadi | Asliddin Choriyev',
      description:
        'Asliddin Choriyevning dasturchi portfoliosi va CV sahifasi (Junior Software Developer, O‘zbekiston). Dasturlash asoslari va AI yordamidagi ishlanmalarni birlashtirib, veb, mobil va avtomatlashtirish uchun amaliy dasturlar yaratish.',
    },
    nav: {
      skipToContent: 'Asosiy qismga o‘tish',
      backToTopAria: 'Asliddin Choriyev — Yuqoriga qaytish',
      logoAlt: 'Asliddin Choriyev logotipi',
      primaryNavAria: 'Asosiy navigatsiya',
      mobileNavAria: 'Mobil navigatsiya',
      languageSwitcherAria: 'Sayt tilini tanlash',
      openMenuAria: 'Menyuni ochish',
      closeMenuAria: 'Menyuni yopish',
      items: {
        projects: 'Loyihalar',
        skills: 'Ko‘nikmalar',
        about: 'Men haqimda',
        education: 'Ta’lim',
        cv: 'CV',
        contact: 'Aloqa',
      },
      cta: 'Aloqa',
    },
    hero: {
      location: 'O‘zbekiston',
      role: 'Junior Software Developer',
      name: 'Asliddin Choriyev',
      headlinePrefix: 'Junior Software',
      headlineAccent: 'Developer',
      supportingText:
        'Veb, mobil va avtomatlashtirish yo‘nalishlarida amaliy dasturlar yarataman. G‘oyalarni ishlaydigan dasturiy mahsulotlarga aylantirishda dasturlash asoslarini AI yordamidagi ishlanmalar bilan birlashtiraman.',
      viewProjectsCta: 'Loyihalarni ko‘rish',
      viewCvCta: 'CV ko‘rish',
      contactCta: 'Bog‘lanish',
      featuredLabel: 'Tanlangan loyihalar',
      featuredTabsAria: 'Tanlangan loyihalarni ko‘rish',
      projectDetailsLink: 'Batafsil',
      githubLink: 'GitHub',
      liveDemoLink: 'Jonli demo',
      spotlightItems: [
        {
          id: 'web',
          tabLabel: '01 · Veb-ilova',
          shortTabLabel: '01 · Veb',
          systemName: 'Business Worlds — Chakana biznes simulyatsiyasi',
          summary:
            'React, TypeScript va Vite yordamida qurilgan interaktiv chakana savdo boshqaruvi simulyatsiyasi.',
          status: 'Fully working',
          specs: [
            'Narx, zaxira, operatsiyalar va bozor hodisalari bo‘yicha bosqichma-bosqich qarorlar',
            'Moliyaviy natijalar va ko‘rsatkichlar uchun React boshqaruv oynalari',
            'Sessiya jarayonini brauzerda lokal saqlash va davom ettirish imkoniyati',
          ],
          slug: 'business-worlds-turnaround-sim',
          repoUrl: 'https://github.com/Asliddin-Choriyev/Business-Worlds',
        },
        {
          id: 'mobile',
          tabLabel: '02 · Mobil ilova',
          shortTabLabel: '02 · Mobil',
          systemName: 'DayOS Mobile — Shaxsiy kundalik rejalashtirgich',
          summary:
            'Android telefonimga o‘rnatilgan va har kuni foydalanadigan shaxsiy rejalashtirgich.',
          status: 'Fully working',
          specs: [
            'Lokal xotirada saqlanuvchi Today, Week, Focus, Prayer va Settings oynalari',
            'Kunlik vazifalar, haftalik maqsadlar, dars jadvali va fokus taymeri',
            'O‘zbekistonning 12 shahri uchun namoz vaqtlari va lokal eslatmalar',
          ],
          slug: 'dayos-student-planner-mobile',
        },
        {
          id: 'bot',
          tabLabel: '03 · Avtomatlashtirish',
          shortTabLabel: '03 · Bot',
          systemName: 'QuizBot — Vaqtli Telegram test boti',
          summary:
            'Vaqtli yakka testlar, savollar importi va natijalarni Excelga eksport qilish uchun Telegram bot.',
          status: 'Fully working',
          specs: [
            'Avtomatik hisob-kitob va xatolar tahliliga ega vaqtli testlar',
            'Excel hamda CSV fayllardan savollar bazasini tekshirib yuklash',
            'Admin ruxsatlari va natijalarni Excel jadvaliga eksport qilish',
          ],
          slug: 'quizbot-telegram-assessment-bot',
          repoUrl: 'https://github.com/Asliddin-Choriyev/quizbot',
        },
      ],
    },
    projects: {
      title: 'Loyihalar',
      subtitle:
        'Veb, mobil, Telegram avtomatlashtirish va AI bilan bog‘liq sakkizta loyiha hamda har birining joriy ishlab chiqish holati.',
      filterAria: 'Loyihalarni toifa bo‘yicha saralash',
      allFilter: 'Barchasi',
      noCategoryTitle: 'Bu toifada loyiha yo‘q',
      noCategoryBody: 'Barcha loyihalarni ko‘rish uchun yuqoridan boshqa toifani tanlang.',
      viewsCount: (count) => `${count} ekran`,
      detailsButton: 'Batafsil',
      githubLabel: 'GitHub',
      githubRepoLabel: 'GitHub repozitoriy',
      liveDemoLabel: 'Jonli demo',
      categories: {
        'Web & Full-Stack': 'Veb',
        'Mobile · React Native': 'Mobil',
        'Python & Telegram Bots': 'Telegram va avtomatlashtirish',
        'Backend & Applied AI': 'AI va ma’lumotlar',
      },
      statuses: {
        'Fully working': 'To‘liq ishlaydi',
        'Partially working': 'Qisman ishlaydi',
        'In development': 'Ishlab chiqilmoqda',
        'Live Deployment': 'Jonli demo',
        'MVP · Active Development': 'Qisman ishlaydi',
        'Active Development': 'Ishlab chiqilmoqda',
        'Prototype · Config Required': 'Qisman ishlaydi',
        'Personal App · In Use': 'To‘liq ishlaydi',
        'Local / Unpublished': 'Lokal loyiha',
        'Pending Approval': 'To‘liq ishlaydi',
        'UI Build · Static': 'Statik UI',
        'Experiment · Prototype': 'Prototip',
        Completed: 'To‘liq ishlaydi',
        Archived: 'Arxivlangan',
      },
      unpublishedLabels: {
        pendingPermission: 'Yopiq kod · Universitet ruxsati kutilmoqda',
        personalPhoneApp: 'Android telefonda o‘rnatilgan · Shaxsiy kod',
        localUnpublished: 'Lokal loyiha · GitHub’ga joylanmagan',
      },
      modal: {
        notFoundTitle: 'Loyiha topilmadi',
        notFoundBodyPrefix: 'Portfolioda',
        notFoundBodySuffix: 'manziliga mos ochiq loyiha topilmadi.',
        backToProjects: 'Loyihalarga qaytish',
        closeAria: 'Oynani yopish',
        screenshotsHeading: 'Skrinshotlar',
        expandButton: 'Kattalashtirish',
        expandAria: 'Skrinshotni to‘liq o‘lchamda ochish',
        zoomAria: 'Skrinshotni kattalashtirish',
        prevButton: 'Oldingi',
        prevAria: 'Oldingi skrinshot',
        nextButton: 'Keyingi',
        nextAria: 'Keyingi skrinshot',
        closeLightboxButton: 'Yopish',
        closeLightboxAria: 'Kattalashtirilgan oynani yopish',
        fullSizeAriaSuffix: 'skrinshot ko‘rinishi',
        viewFallback: (index) => `${index}-ekran`,
        selectScreenshotAria: (index, alt) => `${index}-skrinshotni ko‘rish: ${alt}`,
        devices: {
          Desktop: 'Kompyuter',
          Tablet: 'Planshet',
          Mobile: 'Mobil',
          Overview: 'Umumiy',
        },
        whatIBuiltHeading: 'Amalga oshirilgan ishlar',
        statusAndNotesHeading: 'Holati',
        technologiesHeading: 'Texnologiyalar',
      },
    },
    skills: {
      title: 'Texnik ko‘nikmalar',
      subtitle:
        'Men ishlaydigan texnologiyalar — mustaqil dasturlash, shaxsiy repozitoriy vositalari va hujjatlar yordamidagi tajriba aniq ajratilgan holda.',
      keyAria: 'Ko‘nikma darajalari',
      levelLabels: {
        'Independent Development': 'Mustaqil',
        'Development Tools': 'Dasturlash vositalari',
        'Documentation-Assisted': 'Hujjatlar yordamida',
        'Foundational Knowledge': 'Boshlang‘ich',
      },
      levelDescriptions: {
        'Independent Development': 'mustaqil yozish va tekshirish',
        'Development Tools': 'shaxsiy loyiha repozitoriylari',
        'Documentation-Assisted': 'rasmiy hujjatlar yordamida',
        'Foundational Knowledge': 'tayanch tushunchalar',
      },
      groups: [
        {
          id: 'frontend',
          title: 'Frontend dasturlash',
          level: 'Independent Development',
          technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
          description:
            'React ilovalarini noldan yaratish, qayta ishlatiluvchi komponentlar qurish, props va state boshqaruvi, routing sozlash hamda moslashuvchan interfeyslar ishlab chiqish.',
        },
        {
          id: 'python',
          title: 'Python skriptlar',
          level: 'Independent Development',
          technologies: ['Python'],
          description:
            'Skriptlar va funksiyalar yozish, ro‘yxatlar, lug‘atlar va fayllar bilan ishlash, kutubxonalardan foydalanish hamda kod xatolarini tuzatish.',
        },
        {
          id: 'algorithms',
          title: 'Algoritmik masalalar yechish',
          level: 'Independent Development',
          technologies: ['C++'],
          description: 'C++ yordamida dasturlash va algoritmik masalalarni yechish.',
        },
        {
          id: 'tools',
          title: 'Dasturlash vositalari',
          level: 'Development Tools',
          technologies: ['Git', 'GitHub'],
          description:
            'GitHub repozitoriylarini yaratish hamda shaxsiy loyihalarni mustaqil yuklash va yuritish.',
        },
        {
          id: 'doc-assisted',
          title: 'Hujjatlar yordamida qo‘llaniladigan texnologiyalar',
          level: 'Documentation-Assisted',
          technologies: ['TypeScript', 'REST API so‘rovlari', 'aiogram'],
          description:
            'Ushbu texnologiyalarni zaruratga qarab rasmiy hujjatlar va AI ko‘magida qo‘llash.',
          notes: [
            {
              label: 'TypeScript',
              detail: 'Komponent proplari uchun oddiy tiplar va ma’lumot interfeyslari.',
            },
            {
              label: 'REST API’lar',
              detail:
                'Qaytgan JSON ma’lumotlar bilan React’da ishlash; so‘rovlarni yozishda hujjatlarga murojaat qilish.',
            },
            {
              label: 'aiogram',
              detail:
                'Hujjatlar va AI ko‘magida handlerlar, menyular va bot yangilanishlari bilan ishlash.',
            },
          ],
        },
      ],
      aiApproach: {
        tag: 'Ish yondashuvi',
        title: 'AI yordamida dasturlash',
        description:
          'Veb, mobil va avtomatlashtirish loyihalarida notanish texnologiyalarni o‘rganish, amaliy muammolarga yechim topish va ishlab chiqish jarayonini tezlashtirish uchun AI kodlash agentlaridan foydalanish.',
      },
    },
    about: {
      title: 'Nimalar yarataman',
      bio: [
        'Aniq amaliy ehtiyojlar uchun dasturlar yarataman: veb-ilovalar, Android uchun foydali vositalar, Telegram botlar, avtomatlashtirish dasturlari va interaktiv simulyatsiyalar shular jumlasidan.',
        'Mustaqil dasturlash poydevorim JavaScript, React, HTML, CSS, Python’da skriptlar yozish va C++ tilida masalalar yechishga tayanadi. Shuningdek, notanish texnologiyalarni o‘rganish va amaliy qiyinchiliklarga yechim topishda AI kodlash agentlaridan foydalanaman. Nimani mustaqil yoza olishim va nimani hujjatlar yoki AI ko‘magida bajarishimni har doim aniq ajrataman.',
      ],
      focusAreas: [
        {
          title: 'Turli platformalarda',
          detail:
            'Veb, mobil va avtomatlashtirish loyihalari ustida ishlab, muammoga eng mos formatni tanlash.',
        },
        {
          title: 'Amaliy yechimlar',
          detail:
            'Shunchaki biror texnologiyani ko‘rsatish uchun emas, balki real foydalanish holatlari uchun dasturlar yaratish.',
        },
        {
          title: 'Ish jarayonida ochiqlik',
          detail:
            'Mustaqil dasturlash ko‘nikmalarini hujjatlar va AI yordami bilan birlashtirgan holda haqiqiy imkoniyatlarim haqida ochiq bo‘lish.',
        },
      ],
      cvCallout: {
        eyebrow: 'CV',
        title: 'Rezyume / CV (EN · UZ · RU)',
        description:
          'CV bilan saytda tanishing yoki ingliz, o‘zbek va rus tillaridagi PDF nusxasini yuklab oling.',
        openCvButton: 'CV ko‘rish',
        downloadPdfLabel: 'PDF yuklab olish (UZ)',
      },
    },
    education: {
      title: 'Ta’lim',
      institution: 'Raqamli iqtisodiyot va agrotexnologiyalar universiteti (UDEA), O‘zbekiston',
      programmeLabel: 'Dastur',
      major: 'IT for Business',
      stageLabel: 'Joriy bosqich',
      stage: 'Foundation in Digital Technologies — 1-kurs',
      collaborationLabel: 'Akademik hamkorlik',
      collaboration: 'Coventry University, Buyuk Britaniya',
      formatLabel: 'Shakl va til',
      formatAndLanguage: 'Kunduzgi · Ingliz tili',
      location: 'O‘zbekiston',
    },
    contact: {
      title: 'Bog‘lanish',
      subtitle:
        'Veb, mobil va avtomatlashtirish yo‘nalishlarida dasturiy ta’minot ishlab chiqish bo‘yicha ish takliflari, amaliyot (internship) va hamkorlik uchun ochiqman.',
      sendEmailButton: 'Email yozish',
      copyEmailAria: 'Email manzilini nusxalash',
      copiedLabel: 'Nusxalandi',
      openCvButton: 'CV ko‘rish',
      profilesHeading: 'Aloqa havolalari',
      socialLabels: {
        Email: 'Email',
        Phone: 'Telefon',
        GitHub: 'GitHub',
        Telegram: 'Telegram',
      },
      form: {
        heading: 'Xabar yuborish',
        helperNote:
          'Xabaringiz hech qanday pochta ilovasini ochmasdan, shu sahifaning o‘zidan to‘g‘ridan-to‘g‘ri emailimga yuboriladi.',
        nameLabel: 'Ismingiz',
        namePlaceholder: 'Sardor Karimov',
        emailLabel: 'Email manzilingiz',
        emailPlaceholder: 'ism@misol.uz',
        messageLabel: 'Xabar',
        messagePlaceholder: 'Taklif yoki loyiha haqida qisqacha yozing...',
        submitButton: 'Xabarni yuborish',
        sendingButton: 'Yuborilmoqda...',
        resetButton: 'Formani tozalash',
        successMessage:
          'Xabaringiz muvaffaqiyatli yuborildi — rahmat! Tez orada emailingizga javob beraman.',
        activationMessage:
          'asliddinchoriyev0828@gmail.com pochtasiga bir martalik faollashtirish xati yuborildi. Pochtadagi "Activate Form" tugmasini bir marta bossangiz, keyingi barcha xabarlar to‘g‘ridan-to‘g‘ri keladi.',
        errorMessage:
          'Xabarni yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko‘ring yoki bevosita asliddinchoriyev0828@gmail.com manziliga yozing.',
        errors: {
          nameRequired: 'Ismingizni kiriting.',
          emailRequired: 'Email manzilingizni kiriting.',
          emailInvalid: 'Email manzilini to‘g‘ri shaklda kiriting.',
          messageRequired: 'Xabar matnini kiriting.',
          messageTooShort: 'Xabar kamida 10 ta belgidan iborat bo‘lsin.',
        },
      },
    },
    footer: {
      location: 'O‘zbekiston',
      links: {
        projects: 'Loyihalar',
        skills: 'Ko‘nikmalar',
        about: 'Men haqimda',
        cv: 'CV',
        contact: 'Aloqa',
        top: 'Yuqoriga',
      },
    },
    cv: cvData.locales.uz,
    notFound: {
      eyebrow: '404',
      title: 'Sahifa topilmadi',
      description: 'Siz ochgan havola ushbu portfoliodagi faol sahifaga mos kelmadi.',
      backHomeButton: 'Bosh sahifaga qaytish',
      viewProjectsButton: 'Loyihalarni ko‘rish',
      viewCvButton: 'CV ko‘rish',
    },
  },

  ru: {
    locale: 'ru',
    languageName: 'Русский',
    shortCode: 'RU',
    meta: {
      htmlLang: 'ru',
      ogLocale: 'ru_RU',
      homeTitle: 'Аслиддин Чориев — Junior Software Developer',
      cvTitle: 'Резюме (CV) — Аслиддин Чориев | Junior Software Developer',
      notFoundTitle: '404 — Страница не найдена | Аслиддин Чориев',
      description:
        'Портфолио и резюме Аслиддина Чориева (Junior Software Developer, Узбекистан). Разработка прикладных программ для веба, мобильных устройств и автоматизации с сочетанием базы программирования и AI-ассистированной разработки.',
    },
    nav: {
      skipToContent: 'Перейти к содержимому',
      backToTopAria: 'Аслиддин Чориев — Наверх',
      logoAlt: 'Логотип Аслиддина Чориева',
      primaryNavAria: 'Основная навигация',
      mobileNavAria: 'Мобильная навигация',
      languageSwitcherAria: 'Выбор языка сайта',
      openMenuAria: 'Открыть меню',
      closeMenuAria: 'Закрыть меню',
      items: {
        projects: 'Проекты',
        skills: 'Навыки',
        about: 'Обо мне',
        education: 'Образование',
        cv: 'Резюме',
        contact: 'Контакты',
      },
      cta: 'Контакты',
    },
    hero: {
      location: 'Узбекистан',
      role: 'Junior Software Developer',
      name: 'Аслиддин Чориев',
      headlinePrefix: 'Junior Software',
      headlineAccent: 'Developer',
      supportingText:
        'Разрабатываю прикладные программы для веба, мобильных устройств и автоматизации. Сочетаю базовые навыки программирования с AI-ассистированной разработкой, чтобы превращать идеи в работающие приложения.',
      viewProjectsCta: 'Смотреть проекты',
      viewCvCta: 'Открыть резюме',
      contactCta: 'Связаться',
      featuredLabel: 'Избранные проекты',
      featuredTabsAria: 'Переключение избранных проектов',
      projectDetailsLink: 'Подробнее',
      githubLink: 'GitHub',
      liveDemoLink: 'Открыть демо',
      spotlightItems: [
        {
          id: 'web',
          tabLabel: '01 · Веб-приложение',
          shortTabLabel: '01 · Веб',
          systemName: 'Business Worlds — Симулятор розничного бизнеса',
          summary:
            'Интерактивный веб-симулятор управления ритейлом на React, TypeScript и Vite.',
          status: 'Fully working',
          specs: [
            'Пошаговые решения по ценам, запасам, операциям и событиям рынка',
            'Панели на React для анализа финансов и показателей компании',
            'Локальное сохранение и продолжение сессии в браузере',
          ],
          slug: 'business-worlds-turnaround-sim',
          repoUrl: 'https://github.com/Asliddin-Choriyev/Business-Worlds',
        },
        {
          id: 'mobile',
          tabLabel: '02 · Мобильное',
          shortTabLabel: '02 · Моб.',
          systemName: 'DayOS Mobile — Личный ежедневный планировщик',
          summary:
            'Личный планировщик, установленный и ежедневно используемый на моём Android-смартфоне.',
          status: 'Fully working',
          specs: [
            'Экраны Today, Week, Focus, Prayer и Settings с локальным хранением',
            'Ежедневные задачи, цели на неделю, расписание занятий и фокус-таймер',
            'Время намаза для 12 городов Узбекистана и локальные напоминания',
          ],
          slug: 'dayos-student-planner-mobile',
        },
        {
          id: 'bot',
          tabLabel: '03 · Автоматизация',
          shortTabLabel: '03 · Бот',
          systemName: 'QuizBot — Telegram-бот для тестов на время',
          summary:
            'Telegram-бот для индивидуальных тестов с таймером, импортом вопросов и выгрузкой результатов.',
          status: 'Fully working',
          specs: [
            'Индивидуальные тесты на время с разбором ошибок после сдачи',
            'Проверка и загрузка таблиц вопросов из Excel и CSV',
            'Разграничение прав администратора и экспорт отчётов в Excel',
          ],
          slug: 'quizbot-telegram-assessment-bot',
          repoUrl: 'https://github.com/Asliddin-Choriyev/quizbot',
        },
      ],
    },
    projects: {
      title: 'Проекты',
      subtitle:
        'Восемь проектов в области веба, мобильных приложений, Telegram-автоматизации и AI-инструментов с точным указанием текущего статуса каждого проекта.',
      filterAria: 'Фильтр проектов по категориям',
      allFilter: 'Все',
      noCategoryTitle: 'В этой категории нет проектов',
      noCategoryBody: 'Выберите другую категорию выше, чтобы увидеть все проекты.',
      viewsCount: (count) => `${count} экр.`,
      detailsButton: 'Подробнее',
      githubLabel: 'GitHub',
      githubRepoLabel: 'Репозиторий GitHub',
      liveDemoLabel: 'Открыть демо',
      categories: {
        'Web & Full-Stack': 'Веб',
        'Mobile · React Native': 'Мобильные',
        'Python & Telegram Bots': 'Telegram и автоматизация',
        'Backend & Applied AI': 'AI и данные',
      },
      statuses: {
        'Fully working': 'Полностью работает',
        'Partially working': 'Частично работает',
        'In development': 'В разработке',
        'Live Deployment': 'Онлайн-демо',
        'MVP · Active Development': 'Частично работает',
        'Active Development': 'В разработке',
        'Prototype · Config Required': 'Частично работает',
        'Personal App · In Use': 'Полностью работает',
        'Local / Unpublished': 'Локальный проект',
        'Pending Approval': 'Полностью работает',
        'UI Build · Static': 'Статический UI',
        'Experiment · Prototype': 'Прототип',
        Completed: 'Полностью работает',
        Archived: 'В архиве',
      },
      unpublishedLabels: {
        pendingPermission: 'Закрытый код · Ожидает разрешения вуза',
        personalPhoneApp: 'Установлено на Android-смартфоне · Личный код',
        localUnpublished: 'Локальный проект · Нет на GitHub',
      },
      modal: {
        notFoundTitle: 'Проект не найден',
        notFoundBodyPrefix: 'В портфолио нет открытого проекта с адресом',
        notFoundBodySuffix: '.',
        backToProjects: 'К списку проектов',
        closeAria: 'Закрыть окно проекта',
        screenshotsHeading: 'Скриншоты',
        expandButton: 'Увеличить',
        expandAria: 'Открыть скриншот полностью',
        zoomAria: 'Открыть скриншот полностью',
        prevButton: 'Назад',
        prevAria: 'Предыдущий скриншот',
        nextButton: 'Далее',
        nextAria: 'Следующий скриншот',
        closeLightboxButton: 'Закрыть',
        closeLightboxAria: 'Закрыть полноэкранный просмотр',
        fullSizeAriaSuffix: 'просмотр скриншота',
        viewFallback: (index) => `Экран ${index}`,
        selectScreenshotAria: (index, alt) => `Скриншот ${index}: ${alt}`,
        devices: {
          Desktop: 'Десктоп',
          Tablet: 'Планшет',
          Mobile: 'Мобильный',
          Overview: 'Обзор',
        },
        whatIBuiltHeading: 'Реализация',
        statusAndNotesHeading: 'Статус',
        technologiesHeading: 'Технологии',
      },
    },
    skills: {
      title: 'Технические навыки',
      subtitle:
        'Технологии, с которыми я работаю, с разделением самостоятельной разработки, инструментов ведения репозиториев и работы по документации.',
      keyAria: 'Пояснение к уровням владения',
      levelLabels: {
        'Independent Development': 'Самостоятельно',
        'Development Tools': 'Инструменты разработки',
        'Documentation-Assisted': 'С документацией',
        'Foundational Knowledge': 'Базовый уровень',
      },
      levelDescriptions: {
        'Independent Development': 'пишу и отлаживаю сам',
        'Development Tools': 'ведение личных репозиториев',
        'Documentation-Assisted': 'работаю по официальной документации',
        'Foundational Knowledge': 'основные понятия',
      },
      groups: [
        {
          id: 'frontend',
          title: 'Фронтенд-разработка',
          level: 'Independent Development',
          technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
          description:
            'Создание React-приложений с нуля, разработка переиспользуемых компонентов, управление пропсами и состоянием, настройка маршрутизации и адаптивная вёрстка.',
        },
        {
          id: 'python',
          title: 'Скрипты на Python',
          level: 'Independent Development',
          technologies: ['Python'],
          description:
            'Написание скриптов и функций, работа со списками, словарями и файлами, использование библиотек и отладка кода.',
        },
        {
          id: 'algorithms',
          title: 'Алгоритмические задачи',
          level: 'Independent Development',
          technologies: ['C++'],
          description: 'Решение задач по программированию и алгоритмам на C++.',
        },
        {
          id: 'tools',
          title: 'Инструменты разработки',
          level: 'Development Tools',
          technologies: ['Git', 'GitHub'],
          description:
            'Создание репозиториев на GitHub, самостоятельная загрузка и поддержка личных проектов.',
        },
        {
          id: 'doc-assisted',
          title: 'Технологии с опорой на документацию',
          level: 'Documentation-Assisted',
          technologies: ['TypeScript', 'Запросы к REST API', 'aiogram'],
          description:
            'Применение этих технологий с использованием официальной документации и помощи AI при необходимости.',
          notes: [
            {
              label: 'TypeScript',
              detail: 'Базовая типизация пропсов компонентов и интерфейсов данных.',
            },
            {
              label: 'REST API',
              detail:
                'Работа с полученными JSON-данными в React; обращение к документации при написании самих запросов.',
            },
            {
              label: 'aiogram',
              detail:
                'Работа с обработчиками, меню и обновлениями бота с опорой на документацию и помощь AI.',
            },
          ],
        },
      ],
      aiApproach: {
        tag: 'Рабочий подход',
        title: 'AI-ассистированная разработка',
        description:
          'Использование AI-агентов для изучения незнакомых технологий, решения технических задач реализации и ускорения разработки веб-, мобильных и автоматизационных проектов.',
      },
    },
    about: {
      title: 'Что я разрабатываю',
      bio: [
        'Я создаю прикладные программы под конкретные задачи: веб-приложения, утилиты для Android, Telegram-ботов, инструменты автоматизации и интерактивные симуляции.',
        'Моя самостоятельная база — JavaScript, React, HTML, CSS, скрипты на Python и решение задач на C++. Кроме того, я использую AI-агентов для кода, чтобы разбираться в незнакомых технологиях и преодолевать сложности реализации. Я чётко разграничиваю то, что могу написать самостоятельно, и то, что выполняю с документацией или помощью AI.',
      ],
      focusAreas: [
        {
          title: 'Разные платформы',
          detail:
            'Работа над веб-, мобильными и автоматизационными проектами с выбором формата, который лучше всего подходит задаче.',
        },
        {
          title: 'Практические задачи',
          detail:
            'Создание приложений вокруг реальных сценариев использования, а не просто ради демонстрации технологии.',
        },
        {
          title: 'Честный подход к работе',
          detail:
            'Сочетание самостоятельных навыков программирования с документацией и помощью AI при открытом обозначении своих реальных возможностей.',
        },
      ],
      cvCallout: {
        eyebrow: 'Резюме',
        title: 'Резюме / CV (EN · UZ · RU)',
        description:
          'Откройте резюме на сайте или скачайте PDF-версию на английском, узбекском или русском языке.',
        openCvButton: 'Открыть резюме',
        downloadPdfLabel: 'Скачать PDF (RU)',
      },
    },
    education: {
      title: 'Образование',
      institution: 'Университет цифровой экономики и агротехнологий (UDEA), Узбекистан',
      programmeLabel: 'Программа',
      major: 'IT for Business',
      stageLabel: 'Текущий этап',
      stage: 'Foundation in Digital Technologies — 1-й курс',
      collaborationLabel: 'Академическое партнёрство',
      collaboration: 'Coventry University, Великобритания',
      formatLabel: 'Форма и язык',
      formatAndLanguage: 'Очная форма · Английский язык',
      location: 'Узбекистан',
    },
    contact: {
      title: 'Связаться со мной',
      subtitle:
        'Открыт к предложениям по разработке ПО, стажировкам и совместным проектам в сфере веба, мобильных приложений и автоматизации.',
      sendEmailButton: 'Написать на почту',
      copyEmailAria: 'Скопировать адрес почты',
      copiedLabel: 'Скопировано',
      openCvButton: 'Открыть резюме',
      profilesHeading: 'Контактные ссылки',
      socialLabels: {
        Email: 'Электронная почта',
        Phone: 'Телефон',
        GitHub: 'GitHub',
        Telegram: 'Telegram',
      },
      form: {
        heading: 'Отправить сообщение',
        helperNote:
          'Отправляет сообщение напрямую на мою почту прямо с сайта — открывать почтовый клиент не нужно.',
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Алексей Смирнов',
        emailLabel: 'Ваш email',
        emailPlaceholder: 'name@example.com',
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Коротко напишите о вакансии, стажировке или проекте...',
        submitButton: 'Отправить сообщение',
        sendingButton: 'Отправка...',
        resetButton: 'Очистить форму',
        successMessage:
          'Сообщение успешно отправлено — спасибо! Я отвечу на ваш email в ближайшее время.',
        activationMessage:
          'На почту asliddinchoriyev0828@gmail.com отправлено разовое письмо активации формы. Нажмите в нём "Activate Form" один раз, и все сообщения будут приходить напрямую.',
        errorMessage:
          'Не удалось отправить сообщение. Пожалуйста, попробуйте ещё раз или напишите напрямую на asliddinchoriyev0828@gmail.com.',
        errors: {
          nameRequired: 'Укажите ваше имя.',
          emailRequired: 'Укажите ваш email.',
          emailInvalid: 'Введите корректный адрес email.',
          messageRequired: 'Введите текст сообщения.',
          messageTooShort: 'Напишите хотя бы 10 символов.',
        },
      },
    },
    footer: {
      location: 'Узбекистан',
      links: {
        projects: 'Проекты',
        skills: 'Навыки',
        about: 'Обо мне',
        cv: 'Резюме',
        contact: 'Контакты',
        top: 'Наверх',
      },
    },
    cv: cvData.locales.ru,
    notFound: {
      eyebrow: '404',
      title: 'Страница не найдена',
      description: 'Указанный адрес не соответствует активной странице этого портфолио.',
      backHomeButton: 'На главную',
      viewProjectsButton: 'К проектам',
      viewCvButton: 'Открыть резюме',
    },
  },
};

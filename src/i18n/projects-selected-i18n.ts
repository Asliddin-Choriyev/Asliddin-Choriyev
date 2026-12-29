import { ProjectTranslation } from './types';

export const selectedProjectsTranslations: Record<
  'uz' | 'ru',
  Record<string, ProjectTranslation>
> = {
  uz: {
    'proj-quizbot': {
      title: 'QuizBot — Vaqtli Telegram test boti',
      tagline:
        'Yakka tartibdagi vaqtli testlarni o‘tkazish va natijalarni eksport qilish uchun Telegram bot.',
      cardSummary:
        'Yakka tartibdagi vaqtli testlarni o‘tkazish, savollar bazasini yuklash va natijalarni Excelga eksport qilish uchun Telegram bot.',
      cardHighlights: [
        'Avtomatik hisob-kitobga ega vaqtli yakka test sessiyalari',
        'Test yakunida noto‘g‘ri javoblarni ko‘rsatuvchi xatolar tahlili',
        'Excel/CSV savollar importi va admin uchun Excel natijalar eksporti',
      ],
      summary:
        'Chatning o‘zida yakka tartibdagi vaqtli testlarni o‘tkazish uchun Python, aiogram va SQLite asosida yaratilgan Telegram bot. O‘qituvchilar savollar bazasini Excel yoki CSV fayldan tekshirib yuklashi va natijalarni Excel jadvaliga eksport qilishi, foydalanuvchilar esa test yakunida o‘z xatolarini ko‘rib chiqishi mumkin.',
      architectureFlow: ['Telegram chat', 'Test sessiyasi mantiqi', 'SQLite xotira'],
      statusNote:
        'To‘liq ishlaydigan Telegram bot, manba kodi GitHub’da ochiq. Yakka tartibdagi vaqtli testlarni qo‘llab-quvvatlaydi (guruh testlari rejimi yoqilmagan).',
      role: 'Dasturchi',
      personalContribution: [
        'Avtomatik ball hisoblash va testdan keyingi xatolar tahliliga ega yakka tartibdagi vaqtli test oqimi',
        'Format tekshiruviga ega Excel va CSV savollar bazasi importi',
        'Test mazmuni, foydalanuvchi ruxsatlari va Excel hisobot eksporti uchun admin boshqaruvi',
        'Savollar, foydalanuvchilar va test urinishlarini SQLite bazasida saqlash',
      ],
      workingCapabilities: [
        'Telegram ichida vaqtli yakka testlar va testdan keyingi xatolar tahlili',
        'Tekshiruvdan o‘tgan Excel hamda CSV savollar importi',
        'Ruxsatlar nazoratiga ega admin panel va Excel natijalar eksporti',
      ],
      currentScope:
        'Yakka tartibdagi test jarayonlari to‘liq ishlaydi; guruh testlari rejimi o‘chirib qo‘yilgan.',
    },

    'proj-uzex-ai': {
      title: 'UZEX AI Agent — Sintetik ma’lumotlar so‘rov interfeysi',
      tagline:
        'Sintetik tovar namunalari to‘plamiga so‘rov yuborish uchun Flask, SQLite va LLM API asosidagi veb-interfeys.',
      cardSummary:
        'Sintetik tovar namunalari to‘plamiga tabiiy tilda so‘rov yuboruvchi Flask va SQLite veb-prototipi (rasmiy UZEX ma’lumotlari emas).',
      cardHighlights: [
        'Veb-interfeysga ega Flask, SQLite va Pandas so‘rov tizimi',
        'Matnli so‘rovlar uchun OpenAI-mos LLM API integratsiyasi',
        'Faqat sintetik namuna ma’lumotlar; jonli so‘rovlar uchun ma’lumot fayli va API kalit kerak',
      ],
      summary:
        'Jadvalli tovar ma’lumotlari ustida oddiy matn orqali qidiruvni sinash uchun Python, Flask, SQLite va Pandas yordamida qurilgan veb-prototip. Veb-interfeysni OpenAI-mos LLM API (standart Gemini 2.5 Flash sozlamasi) bilan bog‘lab, sintetik namuna ma’lumotlar bazasidan natija oladi. Loyiha mustaqil o‘quv ishlanmasi bo‘lib, UZEX birjasiga rasmiy aloqasi yo‘q; jonli so‘rovlar ishlashi uchun tashqi CSV/SQLite ma’lumot fayli hamda faol API kalit talab etiladi.',
      architectureFlow: ['Veb so‘rov oynasi', 'Flask + LLM API', 'SQLite namuna bazasi'],
      statusNote:
        'Vercel’da joylashtirilgan qisman ishchi demo; sintetik namuna ma’lumotlardan foydalanadi (rasmiy UZEX yozuvlari emas) va jonli so‘rovlar uchun tashqi CSV/SQLite fayllar hamda LLM API kalitini talab qiladi.',
      role: 'Dasturchi',
      personalContribution: [
        'Foydalanuvchi savollarini SQLite qidiruvi va Pandas xulosalari bilan bog‘lovchi Flask veb-interfeysi',
        'Requests kutubxonasi orqali OpenAI-mos LLM API so‘rovlari (standart Gemini 2.5 Flash sozlamasi)',
        'Sintetik namuna CSV faylidan lokal SQLite bazasini shakllantirish uchun yordamchi skriptlar',
        'Vercel’ga joylashtirilgan ikki tilli demo interfeys va GitHub’dagi ochiq kod',
      ],
      disclaimer:
        'Sintetik namuna ma’lumotlar asosida qurilgan mustaqil prototip — UZEX bilan rasmiy aloqaga ega emas, birja tomonidan tasdiqlanmagan va rasmiy birja ma’lumotlariga ulanmagan.',
      actuallyUsedOverrides: {
        'OpenAI-compatible LLM API': 'OpenAI-mos LLM API',
      },
      workingCapabilities: [
        'SQLite va Pandas bilan ishlovchi veb-interfeys hamda Flask endpointlari',
        'OpenAI-mos LLM API sozlamasi orqali tabiiy tildagi qidiruv oqimi',
        'Vercel’dagi ochiq demo sahifa va GitHub’dagi manba kodi',
      ],
      currentScope:
        'Qisman ishlaydi: interfeys va so‘rov mantig‘i yozilgan, biroq jonli so‘rovlar tashqi sintetik CSV/SQLite bazasi hamda API kalit kiritilishiga bog‘liq.',
    },

    'proj-quran-mobile-app': {
      title: 'Qur’on Karim — O‘qish va yodlash ilovasi',
      tagline:
        'Qur’on o‘qish, oyatlar audiosi, yodlash ko‘rsatkichlari va namoz vaqtlari uchun React Native hamda Expo mobil ilovasi.',
      cardSummary:
        'Tarjimalar bilan Qur’on o‘qish, oyatlar audiosini oflayn yuklab olish, yodlash ko‘rsatkichlari va kunlik namoz vaqtlari uchun mobil ilova.',
      cardHighlights: [
        'Transliteratsiya, tarjimalar va yuklab olinadigan oyatlar audiosiga ega suralar',
        'Yodlash (Hifz) jarayoni, qiyin oyatlar ro‘yxati va Tasbeh hisoblagichi',
        'Kunlik namoz vaqtlari, lokal eslatmalar va Qibla kompasi',
      ],
      summary:
        'Kundalik Qur’on mutolaasi va yodlash mashqlari uchun React Native, Expo va TypeScript asosida yaratilgan shaxsiy mobil ilova. Suralarni transliteratsiya hamda tarjima bilan o‘qish, oyatlar audiosini tinglash yoki oflayn eshitish uchun telefonga yuklab olish, yodlash natijalari va qiyin oyatlarni belgilab borish, shuningdek, kunlik namoz vaqtlari va Qibla yo‘nalishini ko‘rish imkonini beradi.',
      architectureFlow: ['React Native + Expo', 'Qur’on va namoz API', 'Lokal SQLite xotira'],
      statusNote:
        'Expo yordamida yaratilgan va to‘liq ishlaydigan shaxsiy mobil ilova; ommaviy ilova do‘konlariga joylanmagan.',
      role: 'Dasturchi',
      personalContribution: [
        'Qur’on matni, transliteratsiya va tarjimalarni o‘qish uchun ko‘p ekranli mobil navigatsiya',
        'Oyatlar audiosini ijro etish va oflayn tinglash uchun qurilmaga yuklab olish',
        'Yodlash jarayoni, qiyin oyatlar, kunlik davomiylik va Tasbehni lokal SQLite bazasida saqlash',
        'Kunlik namoz vaqtlari, lokal bildirishnomalar va datchikka asoslangan Qibla kompasi',
      ],
      workingCapabilities: [
        'Tashqi API orqali yuklanadigan Qur’on matni, transliteratsiya va tarjimalar',
        'Oyatlar audio pleyeri va oflayn audio yuklamalarni boshqarish',
        'SQLite xotirasida saqlanuvchi yodlash ko‘rsatkichlari, qiyin oyatlar va Tasbeh',
        'Namoz vaqtlari, eslatmalar va Qibla kompasi',
      ],
      currentScope:
        'Shaxsiy foydalanishda to‘liq ishlaydigan mobil ilova; ilovalar do‘konlarida e’lon qilinmagan.',
    },

    'proj-dayos-mobile': {
      title: 'DayOS Mobile — Shaxsiy kundalik rejalashtirgich',
      tagline:
        'Android telefonimga o‘rnatilgan va har kuni amalda ishlatadigan React Native hamda Expo rejalashtirgichim.',
      cardSummary:
        'Vazifalar, haftalik maqsadlar, dars jadvali va namoz vaqtlari uchun Android telefonimda har kuni ishlatadigan shaxsiy mobil rejalashtirgich.',
      cardHighlights: [
        'Qurilma xotirasida saqlanuvchi Today, Week, Focus, Prayer va Settings bo‘limlari',
        'Kunlik vazifalar, haftalik maqsadlar, kunlik sarhisob va dars jadvali',
        'Namozvaqti.uz orqali 12 shahar namoz vaqtlari hamda dars/namoz eslatmalari',
      ],
      summary:
        'React Native va Expo asosida yaratilgan, Android telefonimga o‘rnatib har kuni foydalanadigan shaxsiy mobil rejalashtirgich. Dars jadvali, kunlik vazifalar va loyihalar, haftalik maqsadlar, kunlik sarhisob, fokus taymeri hamda O‘zbekistonning 12 shahri uchun namoz vaqtlarini (Namozvaqti.uz orqali) lokal eslatmalar bilan bitta ilovada birlashtiradi.',
      architectureFlow: ['React Native + Expo', 'Namozvaqti.uz so‘rovi', 'Qurilma xotirasi'],
      statusNote:
        'Android telefonimga o‘rnatilgan va har kuni faol ishlatiladigan to‘liq ishchi shaxsiy ilova; ommaga e’lon qilinmagan.',
      role: 'Dasturchi',
      personalContribution: [
        'AsyncStorage xotirasida saqlanuvchi Today, Week, Focus, Prayer va Settings ekranlari (React Native va Expo)',
        'Kunlik vazifalar va loyihalar ro‘yxati, haftalik maqsadlar, kunlik sarhisob hamda universitet dars jadvali',
        'Namozvaqti.uz orqali O‘zbekistonning 12 ta shahri uchun namoz vaqtlari qidiruvi',
        'Yaqinlashayotgan darslar va namoz vaqtlari uchun lokal telefon bildirishnomalari',
      ],
      workingCapabilities: [
        'Telefon xotirasida saqlanuvchi Today, Week, Focus, Prayer va Settings oynalari',
        'Vazifalar, loyihalar, haftalik maqsadlar, kunlik sarhisob va universitet dars jadvali',
        '12 shahar namoz vaqtlari va lokal dars/namoz eslatmalari',
      ],
      currentScope:
        'Kundalik hayotda qo‘llanilayotgan shaxsiy telefon ilovasi; manba kodi lokal saqlanadi.',
    },

    'proj-udea-edulab-bot': {
      title: 'UDEA Edulab Telegram Bot',
      tagline:
        'Edulab LMS dars jadvali, baholar va o‘quv materiallarini tekshirish uchun talaba tomonidan yaratilgan Telegram bot.',
      cardSummary:
        'Edulab LMS dars jadvali, baholar, muddatlar va PDF o‘quv materiallarini tekshirish uchun mustaqil talaba Telegram boti.',
      cardHighlights: [
        'Dars jadvali, fanlar, baholar, davomat va muddatlarga Telegram’dan tezkor kirish',
        'O‘quv materiallari bo‘limi, PDF fayllarni chatga yuborish va ixtiyoriy eslatmalar',
        'Shifrlangan sessiya tokenlari, /delete_my_data buyrug‘i va UZ/EN/RU tillari',
      ],
      summary:
        'Kundalik o‘quv ma’lumotlarini bevosita Telegram ichida tekshirish uchun Edulab LMS tizimiga ulanuvchi mustaqil talaba boti. Dars jadvallari, fanlar, baholar, davomat, topshiriq muddatlari, PDF o‘quv materiallari va ixtiyoriy eslatmalarni o‘zbek, ingliz hamda rus tillarida taqdim etadi; sessiya tokenlarini shifrlangan holda saqlaydi va /delete_my_data orqali ma’lumotlarni darhol o‘chirishni qo‘llab-quvvatlaydi.',
      architectureFlow: ['Telegram chat (UZ/EN/RU)', 'Edulab LMS ulanishi', 'Shifrlangan sessiya'],
      statusNote:
        'Shaxsiy foydalanishda to‘liq ishlayotgan talaba ishlanmasi; boshqa talabalar uchun ommaviy chiqarish universitet ruxsatini kutmoqda.',
      role: 'Talaba dasturchi',
      personalContribution: [
        'Shifrlangan sessiya tokenlari va /delete_my_data ma’lumotlarni o‘chirish buyrug‘iga ega Edulab LMS kirish oqimi',
        'Dars jadvali, fanlar, baholar, davomat, topshiriqlar va nazoratlar uchun qulay Telegram menyulari',
        'O‘zbek, ingliz va rus tillaridagi interfeysda PDF o‘quv materiallarini to‘g‘ridan-to‘g‘ri chatga yuborish',
        'Topshiriq muddatlari, yangi o‘quv materiallari va baho o‘zgarishlari haqida ixtiyoriy eslatmalar',
      ],
      disclaimer:
        'Talabalar qulayligi uchun mustaqil yaratilgan yordamchi vosita — UDEA universitetining rasmiy mahsuloti emas, universitet tomonidan tasdiqlanmagan va Edulab LMS o‘rnini bosishga mo‘ljallanmagan.',
      workingCapabilities: [
        'Shifrlangan sessiya tokenlari va /delete_my_data o‘chirish imkoniyatiga ega LMS kirish tizimi',
        'Telegram orqali dars jadvali, baholar, davomat, topshiriqlar va PDF materiallarni ko‘rish',
        'O‘zbek, ingliz va rus tillarida muddat, yangi material va baho o‘zgarishi eslatmalari',
      ],
      currentScope:
        'Shaxsiy foydalanishda faol ishlayotgan vosita; kengroq taqdim etish universitet ruxsatiga bog‘liq.',
    },

    'proj-lingua-buddy': {
      title: 'Lingua Buddy — 1:1 Video til almashish MVP',
      tagline:
        'Oddiy suhbatdosh tanlash imkoniyatiga ega dastlabki React va WebRTC til almashish MVP loyihasi.',
      cardSummary:
        'Ikki faol brauzer sessiyasini til juftligi bo‘yicha xotirada bog‘lab, bazaviy WebRTC video qo‘ng‘iroqni sinovchi dastlabki MVP.',
      cardHighlights: [
        'React’da ona tili va o‘rganilayotgan tilni tanlash ekrani',
        'Socket.IO orqali operativ xotirada juftlash va WebRTC signaling',
        'Qo‘ng‘iroq vaqtida mikrofon, kamera, keyingi suhbatdosh va shikoyat tugmalari',
      ],
      summary:
        'React va Vite frontendi hamda Node.js, Express va Socket.IO signaling serveri yordamida til o‘rganuvchilar o‘rtasida 1:1 video suhbatni sinovchi dastlabki MVP. Foydalanuvchilar ona tili va maqsadli tilni tanlaydi, operativ xotiradagi navbatda mos juftlikni kutadi va oddiy boshqaruv tugmalariga ega brauzer WebRTC aloqasi orqali bog‘lanadi. Bu to‘liq yakunlangan til platformasi emas, balki lokal sinov uchun qisman amalga oshirilgan prototipdir.',
      architectureFlow: ['React + WebRTC UI', 'Socket.IO Signaling', 'Xotiradagi navbat'],
      statusNote:
        'Lokal sinov uchun GitHub’ga joylangan qisman ishchi MVP; foydalanuvchi akkauntlari, ma’lumotlar bazasi va production TURN video-relay serverlariga ega emas.',
      role: 'Dasturchi',
      personalContribution: [
        'Til tanlash, navbat kutish holati va video qo‘ng‘iroq oynasi uchun React ekranlari',
        'Express va Socket.IO signaling serveri orqali ulanuvchi brauzer WebRTC hooki',
        'Til juftliklari bo‘yicha oddiy operativ navbat hamda qo‘ng‘iroq tugmalari (mikrofon, kamera, o‘tkazib yuborish, shikoyat oynasi)',
      ],
      workingCapabilities: [
        'Ona tili hamda o‘rganilayotgan tilni tanlash va kutish oynasi',
        'Ikki ulangan brauzer o‘rtasida operativ xotirada juftlash va Socket.IO signaling',
        'Oddiy 1:1 WebRTC qo‘ng‘iroq boshqaruvi (mikrofon, kamera, almashtirish, shikoyat oynasi)',
      ],
      currentScope:
        'Foydalanuvchi autentifikatsiyasi, doimiy ma’lumotlar bazasi va tarmoqlararo TURN relay infratuzilmasiga ega bo‘lmagan dastlabki MVP.',
    },

    'proj-business-worlds': {
      title: 'Business Worlds — Chakana biznes simulyatsiyasi',
      tagline:
        'React, TypeScript va Vite yordamida yaratilgan interaktiv chakana savdo boshqaruvi veb-simulyatsiyasi.',
      cardSummary:
        'Narx belgilash, tovar zaxirasi, operatsiyalar va moliyaviy natijalarni bosqichma-bosqich boshqarish uchun interaktiv React veb-simulyatsiyasi.',
      cardHighlights: [
        'Talab, ombor zaxirasi va moliyani qamrab oluvchi ko‘p bosqichli boshqaruv ssenariylari',
        'Operatsion qarorlar va moliyaviy hisobotlar uchun interaktiv React panellari',
        'Simulyatsiya jarayonini brauzerda lokal saqlash va davom ettirish imkoniyati',
      ],
      summary:
        'React, TypeScript va Vite asosida qurilgan ta’limiy biznes simulyatsiyasi veb-ilovasi. Ishtirokchi chakana kompaniyani rivojlantirish ssenariylaridan bosqichma-bosqich o‘tadi — narxlar, zaxira, joriy xarajatlar va kutilmagan bozor hodisalari bo‘yicha qaror qabul qilib, ularning kompaniya moliyasi hamda ko‘rsatkichlariga ta’sirini tahlil qiladi.',
      architectureFlow: ['React boshqaruv oynalari', 'Simulyatsiya qoidalari', 'Brauzer xotirasi'],
      statusNote: 'To‘liq ishlaydigan veb-simulyatsiya loyihasi, manba kodi GitHub’da ochiq.',
      role: 'Dasturchi',
      personalContribution: [
        'Kompaniya natijalari, bozor hodisalari va moliyaviy hisobotlarni ko‘rish uchun React boshqaruv panellari',
        'Talab, raqobat, tovar zaxirasi va operatsion xarajatlarni hisoblovchi qadam-baqadam simulyatsiya mantig‘i',
        'Qarorlarni rejalashtirish oynalari, bosqich yakuni tahlili hamda sessiyani lokal saqlash/yuklash funksiyasi',
      ],
      workingCapabilities: [
        'Brauzerda ishlovchi ko‘p bosqichli interaktiv chakana biznes simulyatsiyasi',
        'React’da yozilgan operatsion va moliyaviy tahlil oynalari',
        'Simulyatsiya jarayonini lokal xotirada saqlash va qayta yuklash',
      ],
      currentScope: 'GitHub’da joylashtirilgan mustaqil mijoz tomonidagi ta’limiy veb-simulyatsiya.',
    },

    'proj-taxi-platform': {
      title: 'Taxi Platform — Taksi buyurtma veb-prototipi',
      tagline:
        'Yo‘lovchi, haydovchi va admin ekranlarini sinovdan o‘tkazuvchi ishlab chiqish bosqichidagi veb-prototip.',
      cardSummary:
        'React, Leaflet, Express va lokal SQLite demo ma’lumotlari asosida ishlab chiqilayotgan xarita asosidagi ko‘p rolli taksi buyurtma prototipi.',
      cardHighlights: [
        'Yozilgan qismi: React + Leaflet xarita oynalari va o‘zbek/rus/ingliz interfeysi',
        'Yozilgan qismi: Bazaviy narx hisoblash, xizmat hududi tekshiruvi va demo API',
        'Rejada / tugallanmagan: To‘liq safar yakunlash oqimi, himoyalangan auth va deploy',
      ],
      summary:
        'React, Tailwind CSS, Leaflet/OpenStreetMap, Node.js/Express va SQLite yordamida ko‘p rolli (yo‘lovchi, haydovchi va admin) interfeyslar qurishni mashq qilish uchun hozirda ishlab chiqilayotgan shaxsiy veb-loyiha. Xaritada jo‘nash va borish manzilini belgilash, bazaviy yo‘l haqi va xizmat chegarasi qoidalari, WebSocket holat xabarlari hamda lokal demo baza yozilgan. Safarni to‘liq yakunlash jarayonlari, xavfsizlikni mustahkamlash va serverga joylashtirish hali tugallanmagan bo‘lib, bu amaldagi taksi xizmati emas.',
      architectureFlow: ['React + Leaflet UI', 'Express + WebSockets', 'SQLite demo baza'],
      statusNote:
        'Lokal demo ma’lumotlar bilan GitHub’da ishlab chiqilmoqda; yakunlangan dastur yoki amaldagi taksi xizmati emas.',
      role: 'Dasturchi',
      personalContribution: [
        'React, Tailwind CSS va Leaflet xaritalari yordamida yo‘lovchi, haydovchi hamda admin boshlang‘ich veb-oynalari yig‘ildi',
        'Oddiy buyurtma so‘rovlari, hudud chegarasi tekshiruvi va taxminiy narx hisobi uchun Express/SQLite demo endpointlari sozlandi',
        'WebSocket holat yangilanishlari hamda o‘zbek, rus va ingliz tillaridagi interfeys matnlari qo‘shildi',
      ],
      disclaimer:
        'Faqat lokal demo ma’lumotlarda ishlovchi ishlab chiqish jarayonidagi shaxsiy loyiha — real yoki tijoriy taksi xizmati emas.',
      workingCapabilities: [
        'Yozilgan: Leaflet xarita tanloviga ega yo‘lovchi, haydovchi va admin UI prototiplari (UZ/RU/EN)',
        'Yozilgan: Bazaviy narx hisobi va hudud tekshiruviga ega SQLite demo bekendi',
        'Rejada / davom etmoqda: Safarni to‘liq yakunlash oqimlari, production autentifikatsiya va serverga joylash',
      ],
      currentScope:
        'Ishlab chiqilayotgan lokal prototip; bir qator jarayonlar hali yakunlanmagan va internetga joylashtirilmagan.',
    },
  },

  ru: {
    'proj-quizbot': {
      title: 'QuizBot — Telegram-бот для тестов на время',
      tagline:
        'Telegram-бот для проведения индивидуальных тестов с таймером и выгрузки результатов.',
      cardSummary:
        'Telegram-бот для проведения индивидуальных тестов на время, импорта банков вопросов и выгрузки результатов в Excel.',
      cardHighlights: [
        'Индивидуальные тесты с таймером и автоматическим подсчётом баллов',
        'Разбор ошибок с показом неверных ответов после завершения теста',
        'Импорт вопросов из Excel/CSV и выгрузка результатов в Excel для админа',
      ],
      summary:
        'Telegram-бот на Python, aiogram и SQLite для проведения индивидуальных тестов с ограничением времени прямо в чате. Преподаватель может загружать проверенные банки вопросов из файлов Excel или CSV и выгружать результаты в Excel, а участники после завершения видят разбор своих ошибок.',
      architectureFlow: ['Чат Telegram', 'Логика сессии теста', 'Хранилище SQLite'],
      statusNote:
        'Полностью работающий Telegram-бот с открытым исходным кодом на GitHub. Поддерживает индивидуальные тесты на время (групповой режим отключён).',
      role: 'Разработчик',
      personalContribution: [
        'Индивидуальные сессии тестирования с таймером, подсчётом баллов и экраном разбора ошибок',
        'Импорт банков вопросов из Excel и CSV с проверкой структуры файла',
        'Админ-меню для управления тестами, правами доступа и выгрузкой отчётов в Excel',
        'Хранение вопросов, пользователей и попыток прохождения в базе SQLite',
      ],
      workingCapabilities: [
        'Индивидуальные тесты на время и просмотр ошибок после сдачи в Telegram',
        'Импорт и валидация таблиц вопросов из Excel и CSV',
        'Админ-панель с разграничением доступа и экспортом результатов в Excel',
      ],
      currentScope:
        'Индивидуальные сценарии тестирования работают полностью; групповой режим отключён.',
    },

    'proj-uzex-ai': {
      title: 'UZEX AI Agent — Веб-интерфейс запросов к тестовым данным',
      tagline:
        'Веб-интерфейс на Flask, SQLite и LLM API для текстовых запросов к синтетической выборке товарных данных.',
      cardSummary:
        'Веб-прототип на Flask и SQLite для текстовых запросов на естественном языке к синтетической выборке данных (не официальные данные UZEX).',
      cardHighlights: [
        'Веб-интерфейс запросов на базе Flask, SQLite и Pandas',
        'Подключение к OpenAI-совместимому LLM API для текстовых выборок',
        'Работает только с синтетическими данными; для живых запросов нужны файлы выборки и API-ключ',
      ],
      summary:
        'Веб-прототип на Python, Flask, SQLite и Pandas для экспериментов с запросами на естественном языке к табличным данным. Связывает веб-интерфейс с OpenAI-совместимым LLM API (по умолчанию настроен Gemini 2.5 Flash) и выполняет выборки по синтетическому тестовому набору. Проект является самостоятельной учебной разработкой, не связан с биржей UZEX, а для выполнения живых запросов требует подключения внешнего CSV/SQLite-файла данных и действующего API-ключа.',
      architectureFlow: ['Веб-форма запроса', 'Flask + LLM API', 'Тестовая база SQLite'],
      statusNote:
        'Частично работающее демо на Vercel; использует синтетическую выборку (не официальные записи UZEX) и требует внешних файлов CSV/SQLite и API-ключа LLM для живых запросов.',
      role: 'Разработчик',
      personalContribution: [
        'Веб-интерфейс на Flask, связывающий текстовые вопросы с выборками SQLite и сводками Pandas',
        'Отправка запросов к OpenAI-совместимому LLM API через Requests (конфигурация Gemini 2.5 Flash по умолчанию)',
        'Вспомогательные скрипты сборки локальной базы SQLite из синтетического CSV-файла',
        'Двуязычный веб-интерфейс с демо на Vercel и исходным кодом на GitHub',
      ],
      disclaimer:
        'Самостоятельный прототип на синтетических тестовых данных — не аффилирован с биржей UZEX, не одобрен ею и не подключён к официальной биржевой статистике.',
      actuallyUsedOverrides: {
        'OpenAI-compatible LLM API': 'OpenAI-совместимый LLM API',
      },
      workingCapabilities: [
        'Веб-интерфейс и эндпоинты Flask поверх SQLite и Pandas',
        'Сценарий текстового запроса через OpenAI-совместимую конфигурацию LLM API',
        'Публичное демо на Vercel и репозиторий исходного кода на GitHub',
      ],
      currentScope:
        'Частично работает: интерфейс и логика запросов реализованы, но живые ответы зависят от наличия внешнего CSV/SQLite-файла и рабочего API-ключа.',
    },

    'proj-quran-mobile-app': {
      title: "Qur'on Karim — Приложение для чтения и заучивания",
      tagline:
        'Мобильное приложение на React Native и Expo для чтения Корана, прослушивания аудио, учёта заучивания и времени намаза.',
      cardSummary:
        'Мобильное приложение для чтения Корана с переводами, офлайн-загрузкой аудио аятов, отслеживанием заучивания и временем намаза.',
      cardHighlights: [
        'Суры с транслитерацией, переводами и скачиванием аудио для офлайн-доступа',
        'Отслеживание прогресса заучивания (хифза), список сложных аятов и счётчик тасбиха',
        'Ежедневное время намаза, локальные напоминания и компас Киблы',
      ],
      summary:
        'Личное мобильное приложение на React Native, Expo и TypeScript для ежедневного чтения Корана и практики заучивания. Позволяет читать суры с транслитерацией и переводами, слушать или сохранять аудиозаписи аятов для работы без интернета, отмечать прогресс заучивания и сложные аяты на устройстве, а также проверять время намаза и направление Киблы.',
      architectureFlow: ['React Native + Expo', 'API текста и времени намаза', 'Локальная база SQLite'],
      statusNote:
        'Полностью работающее личное мобильное приложение на Expo; не опубликовано в магазинах приложений.',
      role: 'Разработчик',
      personalContribution: [
        'Многоэкранная мобильная навигация для чтения текста, транслитерации и переводов',
        'Воспроизведение аудио аятов с возможностью загрузки файлов в память устройства для офлайн-режима',
        'Локальное сохранение прогресса заучивания, сложных аятов, серий занятий и тасбиха в SQLite',
        'Экран ежедневного времени намаза, локальные уведомления и компас Киблы на датчиках телефона',
      ],
      workingCapabilities: [
        'Загрузка текста Корана, транслитерации и переводов через внешний API',
        'Аудиоплеер аятов и управление загруженными офлайн-файлами',
        'Хранение прогресса заучивания, закладок сложных аятов и тасбиха в SQLite',
        'Время намаза, локальные напоминания и компас Киблы',
      ],
      currentScope:
        'Личное мобильное приложение, полностью работающее при локальном использовании; в публичные сторы не выкладывалось.',
    },

    'proj-dayos-mobile': {
      title: 'DayOS Mobile — Личный ежедневный планировщик',
      tagline:
        'Личный планировщик на React Native и Expo, установленный и ежедневно используемый на моём Android-смартфоне.',
      cardSummary:
        'Личный ежедневный планировщик на моём Android-смартфоне для задач, недельных целей, расписания занятий и времени намаза.',
      cardHighlights: [
        'Вкладки Today, Week, Focus, Prayer и Settings с локальным сохранением на телефоне',
        'Задачи на день, цели на неделю, ежедневные итоги и расписание занятий',
        'Время намаза для 12 городов через Namozvaqti.uz и локальные напоминания',
      ],
      summary:
        'Личный мобильный планировщик на React Native и Expo, установленный на моём Android-смартфоне и используемый каждый день. Объединяет в одном приложении расписание занятий, ежедневные задачи и проекты, цели на неделю, краткие итоги дня, таймер фокуса и время намаза для 12 городов Узбекистана (через Namozvaqti.uz) с локальными уведомлениями.',
      architectureFlow: ['React Native + Expo', 'Запросы Namozvaqti.uz', 'Память устройства'],
      statusNote:
        'Полностью работающее личное приложение, установленное и активно используемое на моём Android-смартфоне; публично не размещалось.',
      role: 'Разработчик',
      personalContribution: [
        'Разделы Today, Week, Focus, Prayer и Settings на React Native и Expo с сохранением данных в AsyncStorage',
        'Списки ежедневных задач и проектов, недельные цели, итоги дня и экран расписания университетских пар',
        'Получение времени намаза для 12 городов Узбекистана через сервис Namozvaqti.uz',
        'Локальные уведомления на телефоне о предстоящих занятиях и времени намаза',
      ],
      workingCapabilities: [
        'Экраны Today, Week, Focus, Prayer и Settings с локальным хранением на устройстве',
        'Учёт задач, проектов, недельных целей, итогов дня и учебного расписания',
        'Время намаза для 12 городов Узбекистана и локальные напоминания',
      ],
      currentScope:
        'Личное мобильное приложение для повседневного использования; исходный код хранится локально.',
    },

    'proj-udea-edulab-bot': {
      title: 'UDEA Edulab Telegram Bot',
      tagline:
        'Студенческий Telegram-бот для проверки расписания, оценок и учебных материалов из Edulab LMS.',
      cardSummary:
        'Самостоятельный студенческий Telegram-инструмент для проверки расписания, оценок, дедлайнов и PDF-материалов из Edulab LMS.',
      cardHighlights: [
        'Быстрый доступ в Telegram к расписанию, предметам, оценкам, посещаемости и дедлайнам',
        'Просмотр материалов курса с прямой отправкой PDF в чат и необязательными уведомлениями',
        'Шифрование сессионных токенов, команда /delete_my_data и интерфейс на UZ/EN/RU',
      ],
      summary:
        'Самостоятельно разработанный студенческий Telegram-бот, подключающийся к системе Edulab LMS для удобной проверки повседневной учебной информации прямо в мессенджере. Показывает расписание занятий, дисциплины, оценки, посещаемость, сроки сдачи заданий, отправляет учебные PDF-файлы и напоминания по выбору на узбекском, английском и русском языках. Сессионные токены хранятся в зашифрованном виде, а команда /delete_my_data позволяет сразу удалить свои данные.',
      architectureFlow: ['Чат Telegram (UZ/EN/RU)', 'Подключение к Edulab LMS', 'Шифрование сессий'],
      statusNote:
        'Полностью работающий студенческий инструмент в личном использовании; открытый запуск для других студентов ожидает разрешения университета.',
      role: 'Студент-разработчик',
      personalContribution: [
        'Авторизация в Edulab LMS с шифрованием сессионных токенов и удалением данных по команде /delete_my_data',
        'Удобные меню в Telegram для расписания, предметов, оценок, посещаемости, заданий и контрольных работ',
        'Прямая отправка учебных PDF-файлов в чат в интерфейсе на узбекском, английском и русском языках',
        'Настраиваемые уведомления о приближающихся дедлайнах, новых материалах и изменении оценок',
      ],
      disclaimer:
        'Самостоятельно созданный вспомогательный студенческий инструмент — не является официальным продуктом UDEA, не одобрен университетом официально и не предназначен для замены Edulab LMS.',
      workingCapabilities: [
        'Вход в LMS с шифрованием сессионных токенов и удалением данных через /delete_my_data',
        'Доступ к расписанию, оценкам, посещаемости, заданиям и PDF-материалам в Telegram',
        'Опциональные уведомления о дедлайнах, новых файлах и оценках на трёх языках (UZ/EN/RU)',
      ],
      currentScope:
        'Рабочий студенческий инструмент в личном пользовании; публичный доступ зависит от разрешения вуза.',
    },

    'proj-lingua-buddy': {
      title: 'Lingua Buddy — MVP видеообмена языками 1:1',
      tagline:
        'Ранний MVP языкового видеообмена на React и WebRTC с базовым подбором собеседника.',
      cardSummary:
        'Ранний MVP языкового обмена 1:1 с сопоставлением двух браузерных сессий в памяти для базовой проверки WebRTC-видеозвонков.',
      cardHighlights: [
        'Экран выбора родного и изучаемого языка на React',
        'Базовый подбор пары в оперативной памяти и WebRTC-сигналинг через Socket.IO',
        'Управление микрофоном, камерой, сменой собеседника и окном жалобы во время звонка',
      ],
      summary:
        'Ранний MVP для проверки видеозвонков 1:1 между изучающими языки с фронтендом на React и Vite и сервером сигналинга на Node.js, Express и Socket.IO. Пользователь выбирает родной и целевой язык, ожидает подходящую пару в очереди в памяти сервера и соединяется через браузерный WebRTC с базовыми кнопками управления звонком. Это частично реализованный прототип для локальной проверки, а не готовая платформа языкового обмена.',
      architectureFlow: ['React + WebRTC UI', 'Сигналинг Socket.IO', 'Очередь в памяти'],
      statusNote:
        'Частично работающий MVP на GitHub для локального тестирования; без учётных записей, базы данных и продакшен TURN-серверов.',
      role: 'Разработчик',
      personalContribution: [
        'Экраны выбора языковой пары, ожидания собеседника и окна видеозвонка на React',
        'Клиентский хук WebRTC-соединения, обменивающийся сигналами через сервер на Express и Socket.IO',
        'Простая очередь подбора по языкам в оперативной памяти и базовые элементы управления звонком (микрофон, камера, пропуск, форма жалобы)',
      ],
      workingCapabilities: [
        'Интерфейс выбора родного и изучаемого языков и экран ожидания',
        'Сопоставление двух открытых браузерных сессий в памяти и сигналинг через Socket.IO',
        'Базовые кнопки 1:1 WebRTC-звонка (микрофон, камера, пропуск партнёра, диалог жалобы)',
      ],
      currentScope:
        'Ранний MVP без регистрации пользователей, постоянного хранения в БД и TURN-ретрансляторов для звонков между разными сетями.',
    },

    'proj-business-worlds': {
      title: 'Business Worlds — Симулятор розничного бизнеса',
      tagline:
        'Интерактивный веб-симулятор управления розничной компанией на React, TypeScript и Vite.',
      cardSummary:
        'Интерактивный веб-симулятор на React для пошагового управления розничными ценами, запасами, операциями и финансами.',
      cardHighlights: [
        'Пошаговые сценарии управления спросом, товарными запасами и финансами',
        'Интерактивные панели на React для принятия решений и просмотра отчётности',
        'Локальное сохранение и загрузка прогресса сессии в браузере',
      ],
      summary:
        'Учебное веб-приложение бизнес-симуляции, разработанное на React, TypeScript и Vite. Игрок проходит многораундовые сценарии управления розничной компанией — принимает решения по ценообразованию, закупкам, операционным затратам и рыночным событиям — и отслеживает, как эти действия отражаются на финансовых результатах и показателях бизнеса.',
      architectureFlow: ['Панели игрока React', 'Правила симуляции', 'Сохранение в браузере'],
      statusNote: 'Полностью работающий веб-симулятор с открытым исходным кодом на GitHub.',
      role: 'Разработчик',
      personalContribution: [
        'Пользовательские панели на React для обзора показателей компании, событий рынка и финансовых отчётов',
        'Пошаговая логика розничной симуляции с расчётом спроса, конкуренции, складских запасов и издержек',
        'Экраны планирования решений на раунд, итоговая сводка и локальное сохранение/загрузка сессии',
      ],
      workingCapabilities: [
        'Интерактивная многораундовая симуляция розничного бизнеса в браузере',
        'Операционные и финансовые дашборды на React',
        'Локальное сохранение и продолжение начатой сессии',
      ],
      currentScope: 'Самостоятельный клиентский учебный веб-симулятор с кодом на GitHub.',
    },

    'proj-taxi-platform': {
      title: 'Taxi Platform — Веб-прототип заказа поездок',
      tagline:
        'Находящийся в разработке веб-прототип экранов пассажира, водителя и администратора.',
      cardSummary:
        'Многоролевой веб-прототип заказа поездок на карте, находящийся в разработке на React, Leaflet, Express и демо-базе SQLite.',
      cardHighlights: [
        'Реализовано: экраны с картой на React + Leaflet и перевод интерфейса (UZ/RU/EN)',
        'Реализовано: базовый расчёт стоимости, проверка зоны и демо-API на SQLite',
        'В планах / не завершено: полный цикл поездки, защищённая авторизация и деплой',
      ],
      summary:
        'Личный учебный веб-проект в стадии разработки для практики создания многоролевых интерфейсов (пассажир, водитель и администратор) на React, Tailwind CSS, Leaflet/OpenStreetMap, Node.js/Express и SQLite. Сейчас реализованы выбор точек подачи и назначения на карте, базовые правила расчёта цены и границ зоны, уведомления о статусе по WebSocket и локальные демо-данные. Полные сквозные сценарии поездки, защита авторизации и развёртывание ещё не завершены; проект не является действующим сервисом такси.',
      architectureFlow: ['React + Leaflet UI', 'Express + WebSockets', 'Демо-база SQLite'],
      statusNote:
        'В разработке на GitHub с локальными демо-данными; не завершённое приложение и не действующий сервис такси.',
      role: 'Разработчик',
      personalContribution: [
        'Собрал начальные веб-экраны пассажира, водителя и администратора на React, Tailwind CSS и картах Leaflet',
        'Настроил демо-эндпоинты Express/SQLite для базовых заявок, проверки зоны обслуживания и оценки стоимости',
        'Добавил передачу статусов по WebSocket и перевод интерфейса на узбекский, русский и английский языки',
      ],
      disclaimer:
        'Личный проект в разработке, запускаемый только на локальных демо-данных — не живой и не коммерческий сервис заказа такси.',
      workingCapabilities: [
        'Реализовано: прототипы интерфейсов пассажира, водителя и админа с выбором на карте Leaflet (UZ/RU/EN)',
        'Реализовано: демо-бэкенд на SQLite с предзаполненными данными, оценкой тарифа и проверкой границ зоны',
        'В планах / в работе: завершение полного цикла поездки, полноценная аутентификация и публикация на сервере',
      ],
      currentScope:
        'Локальный прототип в процессе разработки; ряд пользовательских сценариев ещё не дописан, онлайн-деплоя нет.',
    },
  },
};

export type Lang = 'ru' | 'zh' | 'en';

export const SUPPORTED_LANGS: Lang[] = ['ru', 'zh', 'en'];

export function isLang(value: string | undefined): value is Lang {
  return value === 'ru' || value === 'zh' || value === 'en';
}

export interface SpecRow {
  param: string;
  value: string;
  badge: string;
}

export interface ProductCardItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  route: string;
}

export interface TranslationDict {
  langLabel: string;
  meta: {
    homeTitle: string;
    homeDesc: string;
    demoTitle: string;
    demoDesc: string;
    spacebaseTitle: string;
    spacebaseDesc: string;
    agrisenseTitle: string;
    agrisenseDesc: string;
    projectsTitle: string;
    aboutTitle: string;
  };
  nav: {
    home: string;
    solutions: string;
    products: string;
    demo: string;
    projects: string;
    about: string;
    ctaQuote: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    telemetry: string[];
  };
  trustBar: Array<{ value: string; label: string }>;
  homeProducts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moreLink: string;
    items: ProductCardItem[];
  };
  homePreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openDemo: string;
    newsTitle: string;
    newsSubtitle: string;
    readMore: string;
    articles: Array<{
      date: string;
      tag: string;
      title: string;
      excerpt: string;
      route: string;
    }>;
  };
  leadForm: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    note: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  footer: {
    brandDesc: string;
    hqAddress: string;
    navTitle: string;
    standardsTitle: string;
    contactsTitle: string;
    copyright: string;
    privacy: string;
  };
  mobileBar: {
    telegram: string;
    quote: string;
  };
  demo: {
    backHome: string;
    tabMine: string;
    tabAgri: string;
    tabMineShort: string;
    tabAgriShort: string;
    ctaSimilar: string;
    ctaSimilarShort: string;
    layersHeader: string;
    layersDrawer: string;
    leftSplitMine: string;
    rightSplitMine: string;
    leftSplitAgri: string;
    rightSplitAgri: string;
    load3dBtn: string;
    load3dHint: string;
    loading3d: string;
    loaded3dBadge: string;
    toolsTitle: string;
    tools: string[];
    layers: Array<{ id: string; label: string; defaultOpacity: number }>;
  };
  spacebase: {
    breadcrumb: [string, string, string];
    badge: string;
    title: string;
    subtitle: string;
    tags: string[];
    ctaPdf: string;
    ctaDemo: string;
    specTitle: string;
    specSubtitle: string;
    specColParam: string;
    specColValue: string;
    specs: SpecRow[];
    modulesTitle: string;
    modulesSubtitle: string;
    modules: Array<{ title: string; desc: string }>;
  };
  agrisense: {
    breadcrumb: [string, string, string];
    badge: string;
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaDemo: string;
    archTitle: string;
    archSubtitle: string;
    stages: Array<{ step: string; title: string; product: string; desc: string }>;
    roiTitle: string;
    roi: Array<{ value: string; label: string }>;
    caseEyebrow: string;
    caseTitle: string;
    caseSubtitle: string;
    caseStats: string[];
    caseCta: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      region: string;
      tag: string;
      title: string;
      summary: string;
      metrics: string[];
      image: string;
    }>;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    facts: Array<{ label: string; value: string }>;
    qualificationsTitle: string;
    qualifications: Array<{ title: string; desc: string }>;
    silkRoadTitle: string;
    silkRoadDesc: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationDict> = {
  ru: {
    langLabel: 'RU',
    meta: {
      homeTitle: 'ZCGIS — Интегрированная геопространственная аналитика «Космос–Воздух–Земля»',
      homeDesc:
        'Группа компаний ZCGIS (основана в 1999 г., Сиань, тройная лицензия Class-A): корпоративные ГИС-платформы, БПЛА-аэрофотосъемка, LiDAR и GeoAI для Центральной Азии.',
      demoTitle: 'Онлайн-демо 3D WebGIS — ZCGIS SkyEye® и AgriSense®',
      demoDesc:
        'Интерактивная 3D WebGIS песочница ZCGIS: сравнение 3D Tiles и облака точек LiDAR карьера, NDVI-мониторинг сельхозугодий, координаты WGS84 и СК-42.',
      spacebaseTitle: 'ZCGIS SpaceBase® — Платформа пространственных данных (SDI)',
      spacebaseDesc:
        'Корпоративная инфраструктура пространственных данных ZCGIS SpaceBase®: двойное ядро, локальное развертывание, OGC (WMS/WFS/WMTS/3D Tiles) и СК-42/СК-95/WGS84.',
      agrisenseTitle: 'Цифровое земледелие и мониторинг сельхозугодий — ZCGIS AgriSense®',
      agrisenseDesc:
        'Замкнутый цикл «Спутники + БПЛА SkyEye® → GeoAI® → AgriSense®»: точность контуров 98.5%, 10x ускорение геодезии и 24/7 охрана пахотных земель.',
      projectsTitle: 'Проекты и внедрения ZCGIS в Центральной Азии',
      aboutTitle: 'О компании ZCGIS — Группа геопространственных технологий (Сиань, с 1999 г.)',
    },
    nav: {
      home: 'Главная',
      solutions: 'Решения',
      products: 'Продукты',
      demo: 'Онлайн-демо',
      projects: 'Проекты',
      about: 'О компании',
      ctaQuote: 'Запросить расчет',
    },
    hero: {
      eyebrow: 'ГРУППА КОМПАНИЙ ZCGIS · С 1999 ГОДА · СИАНЬ',
      h1: 'Интегрированная геопространственная аналитика «Космос–Воздух–Земля»',
      subtitle:
        'Более 25 лет опыта в ГИС, БПЛА-аэрофотосъемке и ИИ-мониторинге от группы компаний ZCGIS (Сиань)',
      primaryCta: 'Открыть 3D-демо',
      secondaryCta: 'Написать в Telegram',
      telemetry: ['WGS84 / СК-42 / СК-95', 'OGC (WMS, WFS, WMTS, 3D Tiles)', 'Локальное развертывание'],
    },
    trustBar: [
      { value: '1999 г.', label: '25+ лет опыта в ГИС' },
      { value: 'Class-A', label: 'Тройная высшая лицензия' },
      { value: 'Полный цикл', label: 'Данные + ПО + Планирование' },
      { value: 'Сиань', label: 'Центр Шелкового пути' },
    ],
    homeProducts: {
      eyebrow: 'ТЕХНОЛОГИЧЕСКАЯ ПЛАТФОРМА',
      title: 'Продукты и решения ZCGIS',
      subtitle:
        'Промышленная линейка ГИС-платформ с поддержкой систем координат WGS84, СК-42, СК-95, стандартов OGC и локального развертывания на серверах заказчика.',
      moreLink: 'Подробнее',
      items: [
        {
          id: 'spacebase',
          name: 'ZCGIS SpaceBase®',
          tagline: 'Платформа пространственных данных',
          description:
            'Двухъядерная архитектура: Центр ресурсов и Центр компетенций. Полная совместимость с OGC и системами координат СК-42 / СК-95 / WGS84.',
          image: '/images/product-spacebase.jpg',
          tags: ['Enterprise SDI', 'OGC WMS/WFS', 'СК-42 / WGS84'],
          route: 'products/spacebase',
        },
        {
          id: 'agrisense',
          name: 'ZCGIS AgriSense®',
          tagline: 'Цифровое земледелие и мониторинг',
          description:
            'Спутниковый и БПЛА-мониторинг сельхозугодий, инвентаризация пахотных земель, расчет NDVI и прогнозирование урожайности.',
          image: '/images/product-agrisense.jpg',
          tags: ['Точное земледелие', 'NDVI / ДЗЗ', 'Охрана пашни'],
          route: 'solutions/agrisense',
        },
        {
          id: 'skyeye',
          name: 'ZCGIS SkyEye®',
          tagline: 'Платформа БПЛА-мониторинга и 3D-моделирования',
          description:
            'Маловысотная БПЛА-аэрофотосъемка, воздушное лазерное сканирование LiDAR, построение ортофотопланов DOM/DEM и 3D-моделей карьеров.',
          image: '/images/product-skyeye.jpg',
          tags: ['БПЛА + LiDAR', 'DOM / DEM', '3D Tiles'],
          route: 'demo',
        },
        {
          id: 'geoai',
          name: 'ZCGIS GeoAI®',
          tagline: 'ИИ-аналитика на базе LLM',
          description:
            'Интеграция языковых моделей DeepSeek для геопространственных вопросов-ответов и автоматического дешифрирования снимков ДЗЗ.',
          image: '/images/product-geoai.jpg',
          tags: ['DeepSeek LLM', 'Автодешифрирование', 'GeoQA'],
          route: 'products/spacebase',
        },
      ],
    },
    homePreview: {
      eyebrow: 'ИНТЕРАКТИВНАЯ ПЕСОЧНИЦА',
      title: 'Онлайн-демо 3D WebGIS',
      subtitle:
        'Оцените потоковую передачу 3D Tiles, наклонную фотограмметрию и переключение слоев LiDAR прямо в браузере.',
      openDemo: 'Запустить интерактивное демо',
      newsTitle: 'Технологические новости ZCGIS',
      newsSubtitle: 'Актуальные разработки и внедрения в Центральной Азии.',
      readMore: 'Читать статью',
      articles: [
        {
          date: '12.06.2026',
          tag: 'Class-A · Официально',
          title: 'ZCGIS успешно продлила высшую квалификацию Class-A в сфере территориального планирования',
          excerpt:
            'Министерство природных ресурсов КНР официально утвердило продление лицензии Class-A группы компаний ZCGIS на разработку территориальных планов.',
          route: 'news',
        },
        {
          date: '11.06.2026',
          tag: 'SkyEye® · GeoAI®',
          title: 'Применение БПЛА и ИИ-технологий в полевой верификации изменений землепользования',
          excerpt:
            'Сочетание беспилотной аэрофотосъемки, автономных дронопортов и ИИ-дешифрирования трансформирует мониторинг земель и охрану пашни.',
          route: 'news',
        },
      ],
    },
    leadForm: {
      title: 'Запросить расчет проекта',
      subtitle:
        'Оставьте контакты — наши ГИС-архитекторы подготовят техническое предложение и проведут закрытую демонстрацию платформ ZCGIS.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Александр Иванов',
      companyLabel: 'Компания / Организация',
      companyPlaceholder: 'ТОО «КазГеоСервис»',
      contactLabel: 'Telegram или Email',
      contactPlaceholder: '@username или info@company.kz',
      briefLabel: 'Описание задачи и регион',
      briefPlaceholder: 'Например: БПЛА-съемка карьера 500 км² или локальное развертывание SpaceBase®...',
      submit: 'Отправить запрос',
      note: 'Локальное развертывание и техническая поддержка в странах Центральной Азии.',
      successTitle: 'Запрос успешно отправлен',
      successBody:
        'Инженер ZCGIS свяжется с вами в течение рабочего дня по указанному Telegram или Email.',
      sendAnother: 'Отправить еще один запрос',
    },
    footer: {
      brandDesc:
        'Основана в 1999 году (уставный капитал 50 млн юаней). Обладатель тройной высшей лицензии Class-A в сфере геодезии, территориального и земельного планирования.',
      hqAddress: 'Сиань, провинция Шэньси, КНР — Штаб-квартира ZCGIS (Хаб Шелкового пути)',
      navTitle: 'Навигация',
      standardsTitle: 'Стандарты и контур',
      contactsTitle: 'Связаться с нами',
      copyright: '© 1999–2026 ZCGIS (Чжунцэ Информационные Технологии). Все права защищены.',
      privacy: 'Суверенитет данных · On-Premise',
    },
    mobileBar: {
      telegram: 'Telegram',
      quote: 'Запросить расчет',
    },
    demo: {
      backHome: 'На главную',
      tabMine: '3D-модель рельефа и рудника (ZCGIS SkyEye®)',
      tabAgri: 'Спутниковый мониторинг сельхозугодий (ZCGIS AgriSense®)',
      tabMineShort: 'SkyEye® (Рудник)',
      tabAgriShort: 'AgriSense® (Агро)',
      ctaSimilar: 'Запросить похожий проект',
      ctaSimilarShort: 'Запросить проект',
      layersHeader: 'Слои ГИС · WebGIS',
      layersDrawer: 'Слои ГИС (4)',
      leftSplitMine: '3D Tiles / Ортофото DOM',
      rightSplitMine: 'Облако точек LiDAR / ЦМР DEM',
      leftSplitAgri: 'Оптический снимок ДЗЗ',
      rightSplitAgri: 'Индекс вегетации NDVI / Контуры',
      load3dBtn: 'Загрузить 3D-модель (15 МБ)',
      load3dHint: 'По умолчанию включен легкий 2D-режим для мобильных сетей',
      loading3d: 'Загрузка 3D Tiles...',
      loaded3dBadge: '3D-режим активен · WebGL',
      toolsTitle: 'Инструменты измерений',
      tools: ['Расстояние', 'Площадь', 'Объем выемки', 'Профиль'],
      layers: [
        { id: 'tiles3d', label: '3D Tiles', defaultOpacity: 100 },
        { id: 'dem', label: 'ЦМР / DEM', defaultOpacity: 85 },
        { id: 'dom', label: 'Ортофото / DOM', defaultOpacity: 100 },
        { id: 'lidar', label: 'Облако точек LiDAR', defaultOpacity: 90 },
      ],
    },
    spacebase: {
      breadcrumb: ['Главная', 'Продукты', 'ZCGIS SpaceBase®'],
      badge: 'Двойное ядро: Центр ресурсов + Центр компетенций',
      title: 'ZCGIS SpaceBase®',
      subtitle:
        'Корпоративная платформа пространственных данных (SDI) для ведомств, муниципалитетов и промышленных холдингов Центральной Азии.',
      tags: ['Локальное развертывание', 'СК-42 / СК-95 / WGS84', 'Стандарт OGC'],
      ctaPdf: 'Скачать спецификацию (PDF)',
      ctaDemo: 'Заказать демонстрацию',
      specTitle: 'Технические характеристики и совместимость',
      specSubtitle:
        'Архитектура гарантирует суверенитет данных при развертывании в закрытом контуре и перепроецирование координат без потерь точности.',
      specColParam: 'Параметр системы',
      specColValue: 'Техническая спецификация и стандарты',
      specs: [
        {
          param: 'Системы координат',
          value: 'WGS84, CGCS2000, СК-42, СК-95 (без потерь точности)',
          badge: 'Верифицировано',
        },
        {
          param: 'Стандарты OGC',
          value: 'WMS, WFS, WMTS, WCS, 3D Tiles',
          badge: 'Полная совместимость',
        },
        {
          param: 'Режим развертывания',
          value: 'Закрытый контур / Локальный сервер заказчика (суверенитет данных)',
          badge: 'On-Premise',
        },
        {
          param: 'Форматы данных',
          value: 'OSGB, 3D Tiles, LAS (LiDAR), DOM/DEM, Shapefile/GeoJSON',
          badge: 'Прямой импорт',
        },
      ],
      modulesTitle: 'Ключевые функциональные модули',
      modulesSubtitle:
        'Модульная архитектура позволяет поэтапно масштабировать геоинформационную инфраструктуру под задачи ведомства или предприятия.',
      modules: [
        {
          title: 'Единая карта мониторинга',
          desc: 'Централизованная визуализация всех пространственных слоев, оперативный контроль территорий и аналитические дашборды в реальном времени.',
        },
        {
          title: 'Кадастр и регистрация прав',
          desc: 'Ведение реестра земельных участков, топологическая проверка границ и интеграция с государственными кадастровыми системами.',
        },
        {
          title: '3D-анализ городской среды',
          desc: 'Анализ инсоляции, видимости, плотности застройки и подземных инженерных коммуникаций на базе потоковых 3D Tiles.',
        },
        {
          title: 'ИИ-поиск на базе GeoAI',
          desc: 'Интеллектуальный поиск по пространственным базам на естественном языке с интеграцией LLM-моделей DeepSeek.',
        },
      ],
    },
    agrisense: {
      breadcrumb: ['Главная', 'Решения', 'Цифровое земледелие (ZCGIS AgriSense®)'],
      badge: 'ОТРАСЛЕВОЕ РЕШЕНИЕ · ZCGIS AGRISENSE®',
      title: 'Цифровое земледелие и мониторинг сельхозугодий',
      subtitle:
        'Инвентаризация обширных пахотных угодий Центральной Азии, контроль эффективности орошения, раннее выявление деградации посевов и пресечение нецелевого использования земель.',
      ctaQuote: 'Запросить расчет',
      ctaDemo: 'Открыть 3D-демо',
      archTitle: 'Сквозная замкнутая архитектура «Космос–Воздух–ИИ»',
      archSubtitle:
        'Единый производственный контур сбора данных, нейросетевой обработки и принятия управленческих решений.',
      stages: [
        {
          step: '01 · Сбор данных',
          title: 'Спутники + БПЛА ZCGIS SkyEye®',
          product: 'Satellite & Low-Altitude UAV',
          desc: 'Регулярная мультиспектральная спутниковая съемка и маловысотная аэрофотосъемка БПЛА для высокоточных контуров полей.',
        },
        {
          step: '02 · ИИ-обработка',
          title: 'Движок ZCGIS GeoAI®',
          product: 'Automated Crop & Boundary Extraction',
          desc: 'Автоматическое выделение границ пашни, расчет индексов вегетации NDVI/NDWI, классификация культур и детекция изменений.',
        },
        {
          step: '03 · Принятие решений',
          title: 'Платформа AgriSense®',
          product: 'Yield Forecast, Irrigation & Land Protection',
          desc: 'Прогнозирование урожайности, оптимизация графиков полива, контроль субсидий и охрана плодородных земель.',
        },
      ],
      roiTitle: 'Измеримый экономический эффект',
      roi: [
        { value: '98.5%', label: 'Точность распознавания границ полей' },
        { value: '10x', label: 'Быстрее традиционной геодезии' },
        { value: '24/7', label: 'Динамический контроль нецелевого использования земель' },
      ],
      caseEyebrow: 'КЕЙС ZCGIS · ОХРАНА ПАХОТНЫХ ЗЕМЕЛЬ (БПЛА + ДЗЗ)',
      caseTitle: 'Региональная система мониторинга и охраны сельхозугодий на базе ДЗЗ и БПЛА',
      caseSubtitle:
        'Внедрение комплексной платформы мониторинга на площади сотен тысяч гектаров: автоматическая векторизация контуров пашни, оперативные уведомления о самовольной застройке и полная совместимость с СК-42 / WGS84 на локальных серверах.',
      caseStats: ['100% покрытие района', 'Срок выявления: < 24 ч', 'Локальное развертывание'],
      caseCta: 'Запросить подробный разбор кейса',
    },
    projectsPage: {
      eyebrow: 'ОПЫТ И ВНЕДРЕНИЯ',
      title: 'Реализованные проекты ZCGIS',
      subtitle:
        '25+ лет инженерной практики в пространственных базах данных, горнодобывающем 3D-мониторинге и охране сельхозугодий.',
      items: [
        {
          region: 'Казахстан · Горнодобывающая отрасль',
          tag: 'ZCGIS SkyEye® · LiDAR',
          title: '3D-маркшейдерский мониторинг и подсчет объемов открытого карьера',
          summary:
            'Высокоточная БПЛА-аэрофотосъемка и лазерное сканирование бортов карьера с построением 3D Tiles и расчетом объемов выемки в СК-42.',
          metrics: ['Точность: до 2 см', 'OGC 3D Tiles', 'СК-42 / WGS84'],
          image: '/images/demo-mine-oblique.jpg',
        },
        {
          region: 'Узбекистан · Агропромышленный сектор',
          tag: 'ZCGIS AgriSense® · ДЗЗ + БПЛА',
          title: 'Цифровой реестр орошаемых пахотных земель и контроль NDVI',
          summary:
            'Регулярный спутниковый и БПЛА-мониторинг состояния посевов, выявление водного стресса и автоматическое выделение границ полей.',
          metrics: ['Точность контуров: 98.5%', '10x ускорение', '24/7 контроль'],
          image: '/images/agrisense-case.jpg',
        },
        {
          region: 'Центральная Азия · Муниципальный SDI',
          tag: 'ZCGIS SpaceBase® · On-Premise',
          title: 'Корпоративный геопортал и единая база пространственных данных',
          summary:
            'Развертывание двухъядерной платформы SpaceBase® в закрытом контуре заказчика с интеграцией кадастра и GeoAI-поиска.',
          metrics: ['Закрытый контур', 'WMS/WFS/WMTS', 'GeoAI + DeepSeek'],
          image: '/images/spacebase-dashboard.jpg',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'О ГРУППЕ КОМПАНИЙ ZCGIS',
      title: '25+ лет инженерного лидерства в геопространственных технологиях',
      subtitle:
        'Чжунцэ Информационные Технологии (ZCGIS, основана в 1999 г., штаб-квартира в Сиане) объединяет геодезию, разработку корпоративного ГИС-ПО и территориальное планирование для проектов в Центральной Азии.',
      facts: [
        { label: 'Год основания', value: '1999 г.' },
        { label: 'Уставный капитал', value: '50 млн юаней (RMB)' },
        { label: 'Квалификации', value: 'Тройная лицензия Class-A' },
        { label: 'Штаб-квартира', value: 'Сиань, КНР (Хаб Шелкового пути)' },
      ],
      qualificationsTitle: 'Тройная высшая квалификация Class-A',
      qualifications: [
        {
          title: 'Геодезия и картография (Class-A)',
          desc: 'Полный спектр аэросъемочных, БПЛА-фотограмметрических, LiDAR и высокоточных топографических работ.',
        },
        {
          title: 'Территориальное и пространственное планирование (Class-A)',
          desc: 'Комплексное градостроительное, инфраструктурное и региональное пространственное проектирование.',
        },
        {
          title: 'Земельное планирование и кадастр (Class-A)',
          desc: 'Инвентаризация земельного фонда, охрана пахотных угодий и построение ведомственных кадастровых систем.',
        },
      ],
      silkRoadTitle: 'Сиань — технологический мост в Центральную Азию',
      silkRoadDesc:
        'Прямая транспортная и часовая близость Сианя к Казахстану, Узбекистану, Кыргызстану, Таджикистану и Туркменистану позволяет инженерам ZCGIS оперативно выезжать на объекты и обеспечивать локальное развертывание.',
    },
  },

  zh: {
    langLabel: '中文',
    meta: {
      homeTitle: 'ZCGIS 中策资讯 — “空天地”一体化地理空间智能分析平台（中亚业务）',
      homeDesc:
        '中策资讯科技集团（ZCGIS，1999年创立，西安总部，5000万注册资本，三甲资质）：面向中亚市场的企业级 GIS 空间底座、无人机航测 LiDAR 与 GeoAI 智能解译。',
      demoTitle: '在线 3D WebGIS 交互沙盒 — ZCGIS SkyEye® 与 AgriSense®',
      demoDesc:
        'ZCGIS 在线 WebGIS 沙盒演示：露天矿倾斜摄影 3D Tiles 与 LiDAR 点云卷帘对比、农田 NDVI 遥感监测，支持 WGS84 与 СК-42 实时坐标。',
      spacebaseTitle: 'ZCGIS SpaceBase® — 企业级空间数据基础设施平台（SDI）',
      spacebaseDesc:
        'ZCGIS SpaceBase® 资源中心+能力中心双核架构，支持私有化本地部署、OGC 全标准与 WGS84/CGCS2000/СК-42/СК-95 坐标无损转换。',
      agrisenseTitle: '数字农业与耕地遥感监测方案 — ZCGIS AgriSense®',
      agrisenseDesc:
        '“卫星+无人机 SkyEye® → GeoAI® 智能解译 → AgriSense® 决策平台”闭环架构，地块识别精度 98.5%，效率提升 10 倍，7×24 动态耕地保护。',
      projectsTitle: 'ZCGIS 中亚及丝路标杆项目案例',
      aboutTitle: '关于中策资讯科技集团（ZCGIS）— 1999年创立 · 西安丝路总部',
    },
    nav: {
      home: '首页',
      solutions: '行业方案',
      products: '核心产品',
      demo: '在线演示',
      projects: '标杆项目',
      about: '关于我们',
      ctaQuote: '获取方案报价',
    },
    hero: {
      eyebrow: '中策资讯科技集团 ZCGIS · 始于 1999 · 西安丝路枢纽',
      h1: '“空天地”一体化地理空间智能分析平台',
      subtitle:
        '深耕 GIS、无人机航测与 AI 遥感监测 25+ 年，中策资讯科技集团（西安）为中亚政企提供全周期空间数字底座',
      primaryCta: '体验 3D 在线演示',
      secondaryCta: 'Telegram 即时咨询',
      telemetry: ['WGS84 / СК-42 / СК-95', 'OGC (WMS, WFS, WMTS, 3D Tiles)', '私有化本地部署'],
    },
    trustBar: [
      { value: '1999 年', label: '25+ 年测绘与 GIS 沉淀' },
      { value: '三甲资质', label: '测绘 / 国土规划 / 土地规划甲级' },
      { value: '全链闭环', label: '数据采集 + 自研软件 + 规划咨询' },
      { value: '西安总部', label: '丝绸之路经济带快速响应中亚' },
    ],
    homeProducts: {
      eyebrow: '核心产品矩阵',
      title: 'ZCGIS 自主研发产品与解决方案',
      subtitle:
        '面向中亚五国政府与大型企业打造，全面兼容 WGS84、СК-42、СК-95 坐标系与 OGC 国际标准，支持客户内网本地化安全部署。',
      moreLink: '查看详情',
      items: [
        {
          id: 'spacebase',
          name: 'ZCGIS SpaceBase®',
          tagline: '企业级空间数据底座平台（SDI）',
          description:
            '“资源中心 + 能力中心”双核架构，全面兼容 OGC 国际服务标准及 СК-42 / СК-95 / WGS84 坐标体系，保障数据主权。',
          image: '/images/product-spacebase.jpg',
          tags: ['双核 SDI', 'OGC 全标准', 'СК-42 / WGS84'],
          route: 'products/spacebase',
        },
        {
          id: 'agrisense',
          name: 'ZCGIS AgriSense®',
          tagline: '数字农业与耕地遥感监测平台',
          description:
            '融合多源卫星与无人机遥感，面向大面积农田提供地块确权、NDVI 长势监测、灌溉分析与耕地非农化保护。',
          image: '/images/product-agrisense.jpg',
          tags: ['精准农业', 'NDVI 遥感', '耕地保护'],
          route: 'solutions/agrisense',
        },
        {
          id: 'skyeye',
          name: 'ZCGIS SkyEye®',
          tagline: '无人机低空监测与实景三维平台',
          description:
            '低空无人机倾斜摄影、机载 LiDAR 激光雷达点云处理、DOM/DEM 生产及露天矿山实景三维土方量精确测算。',
          image: '/images/product-skyeye.jpg',
          tags: ['无人机 + LiDAR', 'DOM / DEM', '3D Tiles'],
          route: 'demo',
        },
        {
          id: 'geoai',
          name: 'ZCGIS GeoAI®',
          tagline: '大模型驱动的地理空间 AI 引擎',
          description:
            '深度集成 DeepSeek 大语言模型，实现自然语言空间问答、遥感影像目标自动解译与违建变化智能预警。',
          image: '/images/product-geoai.jpg',
          tags: ['DeepSeek LLM', '自动解译', '空间问答'],
          route: 'products/spacebase',
        },
      ],
    },
    homePreview: {
      eyebrow: '交互式 WebGIS 沙盒',
      title: '3D WebGIS 在线实景演示',
      subtitle:
        '无需安装插件，直接在浏览器体验倾斜摄影 3D Tiles 流式加载、LiDAR 高程对比与实时双坐标系读数。',
      openDemo: '进入交互式 3D 沙盒',
      newsTitle: 'ZCGIS 技术动态',
      newsSubtitle: '中策资讯前沿研发与中亚行业落地实践。',
      readMore: '阅读全文',
      articles: [
        {
          date: '2026-06-12',
          tag: '甲级资质 · 官方公告',
          title: '中策资讯科技集团有限公司城乡规划（国土空间规划）编制单位甲级资质顺利延续',
          excerpt:
            '根据自然资源部 2026 年第七批甲级资质认定公告，中策资讯科技集团城乡规划（国土空间规划）甲级资质顺利延续。',
          route: 'news',
        },
        {
          date: '2026-06-11',
          tag: 'SkyEye® · GeoAI®',
          title: '无人机与 AI 辅助技术在国土变更调查外业举证中的应用',
          excerpt:
            '依托无人机、机巢组网与 AI 智能解译，构建“任务调度—影像采集—智能分析—外业举证”空地协同作业模式。',
          route: 'news',
        },
      ],
    },
    leadForm: {
      title: '获取定制技术方案与报价',
      subtitle:
        '填写您的项目需求，中策资讯 GIS 架构师将在 1 个工作日内通过 Telegram 或邮件与您对接并提供专属演示。',
      nameLabel: '您的姓名',
      namePlaceholder: '张先生 / Азамат',
      companyLabel: '公司或政府机构',
      companyPlaceholder: '机构或企业名称',
      contactLabel: 'Telegram 或企业邮箱',
      contactPlaceholder: '@username 或 name@company.kz',
      briefLabel: '项目需求与所在区域',
      briefPlaceholder: '例如：哈萨克斯坦矿区 500 km² 无人机航测，或 SpaceBase® 本地化私有部署...',
      submit: '提交咨询请求',
      note: '支持私有化本地部署及中亚五国俄语/中文双语技术交付。',
      successTitle: '咨询请求已提交',
      successBody: '中策资讯中亚业务技术团队将在 1 个工作日内通过您预留的联系方式回复。',
      sendAnother: '提交新的咨询',
    },
    footer: {
      brandDesc:
        '中策资讯科技集团创立于 1999 年（注册资本 5000 万元人民币），拥有测绘、国土空间规划、土地规划三项国家甲级资质。',
      hqAddress: '中国·陕西西安 — 中策资讯科技集团总部（丝绸之路中亚枢纽）',
      navTitle: '快速导航',
      standardsTitle: '标准与部署规范',
      contactsTitle: '商务与技术联络',
      copyright: '© 1999–2026 ZCGIS 中策资讯科技集团. 保留所有权利.',
      privacy: '数据主权保障 · 私有化部署',
    },
    mobileBar: {
      telegram: 'Telegram',
      quote: '获取方案报价',
    },
    demo: {
      backHome: '返回首页',
      tabMine: '露天矿山与地形三维模型 (ZCGIS SkyEye®)',
      tabAgri: '农田卫星遥感与 NDVI 监测 (ZCGIS AgriSense®)',
      tabMineShort: 'SkyEye® 矿山三维',
      tabAgriShort: 'AgriSense® 农田',
      ctaSimilar: '咨询同类项目方案',
      ctaSimilarShort: '咨询同类项目',
      layersHeader: 'GIS 图层控制 · WebGIS',
      layersDrawer: 'GIS 图层控制 (4)',
      leftSplitMine: '倾斜摄影 3D Tiles / DOM',
      rightSplitMine: 'LiDAR 高程点云 / DEM',
      leftSplitAgri: '高清光学卫星影像',
      rightSplitAgri: 'NDVI 植被指数 / 地块边界',
      load3dBtn: '按需加载 3D 模型 (15 MB)',
      load3dHint: '移动端默认开启轻量 2D 卷帘模式，避免 WebGL 卡顿与流量消耗',
      loading3d: '正在加载 3D Tiles...',
      loaded3dBadge: '3D 实景模式已激活 · WebGL',
      toolsTitle: '空间量测工具',
      tools: ['距离量测', '面积量测', '方量计算', '地形剖面'],
      layers: [
        { id: 'tiles3d', label: '3D Tiles 实景三维', defaultOpacity: 100 },
        { id: 'dem', label: '数字高程模型 (DEM)', defaultOpacity: 85 },
        { id: 'dom', label: '数字正射影像 (DOM)', defaultOpacity: 100 },
        { id: 'lidar', label: 'LiDAR 激光点云', defaultOpacity: 90 },
      ],
    },
    spacebase: {
      breadcrumb: ['首页', '核心产品', 'ZCGIS SpaceBase®'],
      badge: '双核架构：资源中心 + 能力中心',
      title: 'ZCGIS SpaceBase®',
      subtitle:
        '面向中亚政府部门、城市治理与大型能源矿企打造的自主可控企业级空间数据基础设施平台（SDI）。',
      tags: ['私有化本地部署', 'СК-42 / СК-95 / WGS84', 'OGC 国际标准'],
      ctaPdf: '下载技术规格书 (PDF)',
      ctaDemo: '预约专属演示',
      specTitle: '技术兼容性与核心规格',
      specSubtitle:
        '全栈国产化与私有化闭环部署保障客户数据主权，底层数学引擎确保中亚常用坐标系无损高精度转换。',
      specColParam: '系统参数项',
      specColValue: '技术规格与兼容标准',
      specs: [
        {
          param: '支持坐标系',
          value: 'WGS84、CGCS2000、СК-42、СК-95（无损高精度动态投影）',
          badge: '已通过验证',
        },
        {
          param: 'OGC 国际标准',
          value: 'WMS、WFS、WMTS、WCS、3D Tiles',
          badge: '完全兼容',
        },
        {
          param: '部署模式',
          value: '内网闭环 / 客户本地私有服务器部署（保障绝对数据主权）',
          badge: 'On-Premise',
        },
        {
          param: '支持数据格式',
          value: 'OSGB、3D Tiles、LAS (LiDAR)、DOM/DEM、Shapefile/GeoJSON',
          badge: '原生直读',
        },
      ],
      modulesTitle: '四大核心功能子模块',
      modulesSubtitle: '模块化积木式扩展，支撑政企客户按阶段平滑建设空间信息基础设施。',
      modules: [
        {
          title: '全要素“一张图”监测',
          desc: '汇聚多源遥感影像、矢量专题与物联网实时感知数据，构建全域可视化指挥大屏。',
        },
        {
          title: '地籍管理与确权登记',
          desc: '支撑农田、矿权与城市宗地全生命周期管理，内置拓扑核查引擎并无缝对接既有地籍库。',
        },
        {
          title: '城市实景三维空间分析',
          desc: '基于 3D Tiles 提供日照分析、通视分析、天际线管控与地下管网三维协同分析。',
        },
        {
          title: 'GeoAI 智能空间检索',
          desc: '内置 DeepSeek 大模型能力，支持自然语言查询空间属性、自动成图与专题分析报告生成。',
        },
      ],
    },
    agrisense: {
      breadcrumb: ['首页', '行业方案', '数字农业与耕地监测 (ZCGIS AgriSense®)'],
      badge: '行业解决方案 · ZCGIS AGRISENSE®',
      title: '数字农业与耕地遥感动态监测',
      subtitle:
        '直击中亚广袤耕地确权难、水资源灌溉调度粗放、农田非农化监管滞后等核心痛点，构建全周期智慧农业空间底座。',
      ctaQuote: '获取方案报价',
      ctaDemo: '体验 3D 在线演示',
      archTitle: '“空天地 + AI”端到端闭环架构',
      archSubtitle: '从数据自动化采集、大模型智能提取到业务级决策预警的完整技术链路。',
      stages: [
        {
          step: '01 · 数据采集',
          title: '多源卫星 + ZCGIS SkyEye® 无人机',
          product: 'Satellite & Low-Altitude UAV',
          desc: '周期性高分多光谱卫星巡查结合低空无人机精细航测，获取厘米级农田正射影像与高程数据。',
        },
        {
          step: '02 · AI 智能处理',
          title: 'ZCGIS GeoAI® 遥感解译引擎',
          product: 'Automated Crop & Boundary Extraction',
          desc: '自动提取耕地地块边界、计算 NDVI/NDWI 长势与墒情指数、识别作物种植结构与图斑变化。',
        },
        {
          step: '03 · 业务决策',
          title: 'ZCGIS AgriSense® 农业决策平台',
          product: 'Yield Forecast, Irrigation & Land Protection',
          desc: '输出区域估产预测、精准灌溉调度建议、农业补贴核查与耕地非农化全天候预警。',
        },
      ],
      roiTitle: '可量化的核心业务价值',
      roi: [
        { value: '98.5%', label: '农田地块边界 AI 自动识别精度' },
        { value: '10x', label: '相较传统人工测绘效率提升倍数' },
        { value: '24/7', label: '耕地非农化与违规占地动态监管' },
      ],
      caseEyebrow: '标杆案例 · 卫星 + 无人机耕地保护项目',
      caseTitle: '区域级“空天地”耕地保护与农田长势智能监测系统',
      caseSubtitle:
        '基于中策资讯真实落地项目：覆盖数十万公顷耕地，实现地块边界自动矢量化、24 小时内违建变化预警，并全面适配 СК-42 / WGS84 坐标与本地私有服务器部署。',
      caseStats: ['区域 100% 全覆盖', '变化预警 < 24 小时', '私有化本地部署'],
      caseCta: '获取完整案例白皮书',
    },
    projectsPage: {
      eyebrow: '工程实践与标杆案例',
      title: 'ZCGIS 典型落地项目',
      subtitle: '25+ 年沉淀，涵盖矿山实景三维、大面积耕地遥感保护与政企空间数据底座建设。',
      items: [
        {
          region: '哈萨克斯坦 · 矿业与基础设施',
          tag: 'ZCGIS SkyEye® · LiDAR',
          title: '大型露天矿山实景三维测绘与高精度方量动态监测',
          summary:
            '采用低空无人机倾斜摄影与机载 LiDAR，构建 СК-42 坐标系下的 3D Tiles 数字孪生矿山，实现边坡稳定性与采剥方量精细计算。',
          metrics: ['绝对精度达 2 cm', 'OGC 3D Tiles', 'СК-42 / WGS84'],
          image: '/images/demo-mine-oblique.jpg',
        },
        {
          region: '乌兹别克斯坦 · 现代农业与水利',
          tag: 'ZCGIS AgriSense® · 卫星 + 无人机',
          title: '灌区耕地数字化确权与 NDVI 作物长势监测平台',
          summary:
            '构建周期性遥感监测体系，精准识别农田边界、评估水资源灌溉效率并自动预警耕地违规占用。',
          metrics: ['识别精度 98.5%', '效率提升 10 倍', '7×24 动态监管'],
          image: '/images/agrisense-case.jpg',
        },
        {
          region: '中亚区域 · 政企空间数据底座',
          tag: 'ZCGIS SpaceBase® · 私有部署',
          title: '自然资源“一张图”与企业级空间数据基础设施（SDI）',
          summary:
            '在客户内网闭环部署双核 SpaceBase® 平台，打通地籍登记、OGC 服务分发与 DeepSeek GeoAI 智能检索。',
          metrics: ['内网闭环部署', 'WMS/WFS/WMTS', 'GeoAI + DeepSeek'],
          image: '/images/spacebase-dashboard.jpg',
        },
      ],
    },
    aboutPage: {
      eyebrow: '关于中策资讯科技集团',
      title: '25+ 年地理空间技术创新与三甲工程实力',
      subtitle:
        '中策资讯科技集团（ZCGIS）创立于 1999 年，总部位于西安，注册资本 5000 万元，集测绘数据获取、自主 GIS 软件研发与国土空间规划于一体，深度服务“一带一路”中亚市场。',
      facts: [
        { label: '创立年份', value: '1999 年' },
        { label: '注册资本', value: '5000 万元人民币' },
        { label: '核心资质', value: '测绘 / 国土规划 / 土地规划三甲' },
        { label: '集团总部', value: '中国西安（丝绸之路起点枢纽）' },
      ],
      qualificationsTitle: '国家三项甲级资质保障',
      qualifications: [
        {
          title: '测绘甲级资质',
          desc: '具备航空摄影测量、无人机低空航测、机载 LiDAR、实景三维及高精度地理信息系统工程全链条能力。',
        },
        {
          title: '国土空间规划甲级资质',
          desc: '提供区域战略规划、城市总体规划与基础设施空间布局的顶层咨询与数字化落地。',
        },
        {
          title: '土地规划甲级资质',
          desc: '深耕土地资源调查评价、耕地保护监测与地籍信息化建设，助力区域土地资源高效治理。',
        },
      ],
      silkRoadTitle: '立足西安，快速响应中亚五国',
      silkRoadDesc:
        '依托西安作为中亚峰会举办地及丝绸之路核心枢纽的区位与时区优势，ZCGIS 可为哈萨克斯坦、乌兹别克斯坦、吉尔吉斯斯坦、塔吉克斯坦与土库曼斯坦客户提供高效的现场踏勘与本地化交付支持。',
    },
  },

  en: {
    langLabel: 'EN',
    meta: {
      homeTitle: 'ZCGIS — Integrated Space–Air–Ground Geospatial Intelligence for Central Asia',
      homeDesc:
        'ZCGIS Group (founded 1999, Xi’an HQ, Triple Class-A qualifications): Enterprise GIS, UAV photogrammetry, LiDAR, and GeoAI solutions for Central Asia.',
      demoTitle: 'Live 3D WebGIS Demo Sandbox — ZCGIS SkyEye® & AgriSense®',
      demoDesc:
        'Interactive 3D WebGIS sandbox by ZCGIS: 3D Tiles vs LiDAR open-pit mine swipe comparison, NDVI crop monitoring, live WGS84 & SK-42 coordinates.',
      spacebaseTitle: 'ZCGIS SpaceBase® — Enterprise Spatial Data Infrastructure (SDI)',
      spacebaseDesc:
        'Dual-core Enterprise SDI platform with on-premise data sovereignty, OGC (WMS/WFS/WMTS/3D Tiles), and lossless WGS84/CGCS2000/SK-42/SK-95 projection.',
      agrisenseTitle: 'Precision Agriculture & Farmland Monitoring — ZCGIS AgriSense®',
      agrisenseDesc:
        'Closed-loop Satellite + UAV SkyEye® → GeoAI® → AgriSense® platform: 98.5% boundary accuracy, 10x faster surveying, 24/7 farmland protection.',
      projectsTitle: 'ZCGIS Central Asia Projects & Case Studies',
      aboutTitle: 'About ZCGIS Group — Geospatial Technology Leader Since 1999 (Xi’an)',
    },
    nav: {
      home: 'Home',
      solutions: 'Solutions',
      products: 'Products',
      demo: 'Live Demo',
      projects: 'Projects',
      about: 'About Us',
      ctaQuote: 'Get a Quote',
    },
    hero: {
      eyebrow: 'ZCGIS TECHNOLOGY GROUP · EST. 1999 · XI’AN SILK ROAD HUB',
      h1: 'Integrated Space–Air–Ground Geospatial Intelligence',
      subtitle:
        '25+ years of enterprise GIS, UAV photogrammetry, and AI remote sensing excellence from ZCGIS Group (Xi’an) for Central Asia',
      primaryCta: 'Launch 3D Demo',
      secondaryCta: 'Message on Telegram',
      telemetry: ['WGS84 / SK-42 / SK-95', 'OGC (WMS, WFS, WMTS, 3D Tiles)', 'On-Premise Deployment'],
    },
    trustBar: [
      { value: 'Est. 1999', label: '25+ Years in GIS & Surveying' },
      { value: 'Class-A', label: 'Triple Class-A Qualifications' },
      { value: 'Full Lifecycle', label: 'Data + Software + Planning' },
      { value: 'Xi’an HQ', label: 'Silk Road Hub for Central Asia' },
    ],
    homeProducts: {
      eyebrow: 'TECHNOLOGY PLATFORM',
      title: 'ZCGIS Product & Solution Matrix',
      subtitle:
        'Industrial geospatial platforms engineered for Central Asia with native WGS84, SK-42, SK-95 compatibility, OGC standards, and on-premise deployment.',
      moreLink: 'Explore',
      items: [
        {
          id: 'spacebase',
          name: 'ZCGIS SpaceBase®',
          tagline: 'Enterprise Spatial Data Infrastructure (SDI)',
          description:
            'Dual-core architecture (Resource Center & Capability Center) with full OGC compliance and lossless SK-42 / SK-95 / WGS84 support.',
          image: '/images/product-spacebase.jpg',
          tags: ['Enterprise SDI', 'OGC WMS/WFS', 'SK-42 / WGS84'],
          route: 'products/spacebase',
        },
        {
          id: 'agrisense',
          name: 'ZCGIS AgriSense®',
          tagline: 'Precision Agriculture & Farmland Monitoring',
          description:
            'Satellite and UAV farmland protection, arable parcel inventory, multispectral NDVI crop analytics, and yield forecasting.',
          image: '/images/product-agrisense.jpg',
          tags: ['Precision Ag', 'NDVI Analytics', 'Land Protection'],
          route: 'solutions/agrisense',
        },
        {
          id: 'skyeye',
          name: 'ZCGIS SkyEye®',
          tagline: 'UAV Photogrammetry & 3D Modeling Platform',
          description:
            'Low-altitude UAV mapping, airborne LiDAR point clouds, DOM/DEM generation, and open-pit mine volumetric analysis.',
          image: '/images/product-skyeye.jpg',
          tags: ['UAV + LiDAR', 'DOM / DEM', '3D Tiles'],
          route: 'demo',
        },
        {
          id: 'geoai',
          name: 'ZCGIS GeoAI®',
          tagline: 'LLM-Powered Geospatial AI Engine',
          description:
            'DeepSeek LLM integration for natural-language geospatial Q&A, automated object extraction, and remote sensing change detection.',
          image: '/images/product-geoai.jpg',
          tags: ['DeepSeek LLM', 'Auto-Extraction', 'GeoQA'],
          route: 'products/spacebase',
        },
      ],
    },
    homePreview: {
      eyebrow: 'INTERACTIVE SANDBOX',
      title: 'Live 3D WebGIS Preview',
      subtitle:
        'Experience streaming 3D Tiles oblique photogrammetry, LiDAR elevation layers, and real-time coordinate telemetry directly in your browser.',
      openDemo: 'Launch Live Demo',
      newsTitle: 'Latest ZCGIS Tech Insights',
      newsSubtitle: 'Engineering breakthroughs and Central Asia deployments.',
      readMore: 'Read article',
      articles: [
        {
          date: 'Jun 12, 2026',
          tag: 'Class-A · Official',
          title: 'ZCGIS Officially Renews Class-A Territorial & Spatial Planning Qualification',
          excerpt:
            'The Ministry of Natural Resources approved the renewal of ZCGIS Group’s top-tier Class-A urban and territorial planning qualification.',
          route: 'news',
        },
        {
          date: 'Jun 11, 2026',
          tag: 'SkyEye® · GeoAI®',
          title: 'UAV & AI-Assisted Verification in National Land-Use Change Surveys',
          excerpt:
            'Autonomous UAV docks and GeoAI interpretation transform field verification into a closed-loop air-ground workflow.',
          route: 'news',
        },
      ],
    },
    leadForm: {
      title: 'Request a Project Proposal',
      subtitle:
        'Share your requirements — our GIS architects will prepare a tailored technical specification and private demo.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alexey Petrov',
      companyLabel: 'Company / Organization',
      companyPlaceholder: 'KazGeoService LLP',
      contactLabel: 'Telegram or Email',
      contactPlaceholder: '@username or info@company.kz',
      briefLabel: 'Project Scope & Region',
      briefPlaceholder: 'e.g., 500 km² open-pit UAV LiDAR survey or on-premise SpaceBase® deployment...',
      submit: 'Submit Inquiry',
      note: 'On-premise private server deployment and dedicated engineering support across Central Asia.',
      successTitle: 'Inquiry Received',
      successBody:
        'A ZCGIS solutions engineer will reach out via your Telegram or Email within one business day.',
      sendAnother: 'Send another inquiry',
    },
    footer: {
      brandDesc:
        'Founded in 1999 (50M RMB registered capital) with Triple Class-A qualifications in surveying, spatial planning, and land planning.',
      hqAddress: 'Xi’an, Shaanxi, China — ZCGIS Group HQ (Silk Road Hub)',
      navTitle: 'Navigation',
      standardsTitle: 'Standards & Sovereignty',
      contactsTitle: 'Direct Channels',
      copyright: '© 1999–2026 ZCGIS Technology Group. All rights reserved.',
      privacy: 'Data Sovereignty · On-Premise',
    },
    mobileBar: {
      telegram: 'Telegram',
      quote: 'Get a Quote',
    },
    demo: {
      backHome: 'Back to Home',
      tabMine: '3D Terrain & Open-Pit Mine (ZCGIS SkyEye®)',
      tabAgri: 'Satellite Farmland Monitoring (ZCGIS AgriSense®)',
      tabMineShort: 'SkyEye® (Mine)',
      tabAgriShort: 'AgriSense® (Agri)',
      ctaSimilar: 'Request Similar Project',
      ctaSimilarShort: 'Request Project',
      layersHeader: 'GIS Layers · WebGIS',
      layersDrawer: 'GIS Layers (4)',
      leftSplitMine: '3D Tiles / Orthophoto DOM',
      rightSplitMine: 'LiDAR Point Cloud / DEM',
      leftSplitAgri: 'Optical Satellite Imagery',
      rightSplitAgri: 'NDVI Vegetation / Field Parcels',
      load3dBtn: 'Load 3D Model (15 MB)',
      load3dHint: 'Lightweight 2D swipe view enabled by default for mobile networks',
      loading3d: 'Loading 3D Tiles...',
      loaded3dBadge: '3D Mode Active · WebGL',
      toolsTitle: 'Measurement Tools',
      tools: ['Distance', 'Area', 'Cut/Fill Volume', 'Elevation Profile'],
      layers: [
        { id: 'tiles3d', label: '3D Tiles', defaultOpacity: 100 },
        { id: 'dem', label: 'DEM Elevation', defaultOpacity: 85 },
        { id: 'dom', label: 'Orthophoto / DOM', defaultOpacity: 100 },
        { id: 'lidar', label: 'LiDAR Point Cloud', defaultOpacity: 90 },
      ],
    },
    spacebase: {
      breadcrumb: ['Home', 'Products', 'ZCGIS SpaceBase®'],
      badge: 'Dual-Core: Resource Center + Capability Center',
      title: 'ZCGIS SpaceBase®',
      subtitle:
        'Enterprise Spatial Data Infrastructure (SDI) engineered for ministries, municipalities, and industrial groups across Central Asia.',
      tags: ['On-Premise Deployment', 'SK-42 / SK-95 / WGS84', 'OGC Compliant'],
      ctaPdf: 'Download Datasheet (PDF)',
      ctaDemo: 'Book Private Demo',
      specTitle: 'Technical Compatibility Specifications',
      specSubtitle:
        'Built for air-gapped data sovereignty and mathematically lossless coordinate transformations.',
      specColParam: 'System Parameter',
      specColValue: 'Technical Specification & Standards',
      specs: [
        {
          param: 'Coordinate Systems',
          value: 'WGS84, CGCS2000, SK-42, SK-95 (lossless precision)',
          badge: 'Verified',
        },
        {
          param: 'OGC Standards',
          value: 'WMS, WFS, WMTS, WCS, 3D Tiles',
          badge: 'Full Compliance',
        },
        {
          param: 'Deployment Mode',
          value: 'Air-gapped / Customer On-Premise Server (Full Data Sovereignty)',
          badge: 'On-Premise',
        },
        {
          param: 'Supported Formats',
          value: 'OSGB, 3D Tiles, LAS (LiDAR), DOM/DEM, Shapefile/GeoJSON',
          badge: 'Native Import',
        },
      ],
      modulesTitle: 'Core Functional Sub-Modules',
      modulesSubtitle:
        'Modular SDI architecture designed to scale seamlessly across departments and regions.',
      modules: [
        {
          title: 'Unified Monitoring Map',
          desc: 'Centralized multi-layer visualization, operational telemetry, and executive geospatial dashboards.',
        },
        {
          title: 'Cadastre & Land Registry',
          desc: 'Parcel lifecycle registry, topological boundary validation, and seamless national cadastre integration.',
        },
        {
          title: '3D Urban Environment Analysis',
          desc: 'Line-of-sight, solar exposure, building density, and underground utility analysis powered by 3D Tiles.',
        },
        {
          title: 'GeoAI Natural-Language Search',
          desc: 'LLM-powered spatial search and automated reporting integrated with DeepSeek.',
        },
      ],
    },
    agrisense: {
      breadcrumb: ['Home', 'Solutions', 'Precision Agriculture (ZCGIS AgriSense®)'],
      badge: 'INDUSTRY SOLUTION · ZCGIS AGRISENSE®',
      title: 'Precision Agriculture & Farmland Monitoring',
      subtitle:
        'Solving large-scale arable land auditing, irrigation efficiency, crop health tracking, and illegal encroachment prevention across Central Asia.',
      ctaQuote: 'Get a Quote',
      ctaDemo: 'Launch 3D Demo',
      archTitle: 'End-to-End Closed-Loop Architecture',
      archSubtitle: 'Unified Space–Air–AI workflow from automated acquisition to actionable decisions.',
      stages: [
        {
          step: '01 · Data Acquisition',
          title: 'Satellites + ZCGIS SkyEye® UAV',
          product: 'Satellite & Low-Altitude UAV',
          desc: 'Scheduled multispectral satellite imagery paired with low-altitude UAV surveys for centimeter-accurate field boundaries.',
        },
        {
          step: '02 · AI Processing',
          title: 'ZCGIS GeoAI® Engine',
          product: 'Automated Crop & Boundary Extraction',
          desc: 'Automated parcel extraction, NDVI/NDWI vegetation indexing, crop classification, and change detection.',
        },
        {
          step: '03 · Decision Making',
          title: 'ZCGIS AgriSense® Platform',
          product: 'Yield Forecast, Irrigation & Land Protection',
          desc: 'Yield forecasting, irrigation scheduling, subsidy verification, and continuous arable land protection.',
        },
      ],
      roiTitle: 'Quantified Operational ROI',
      roi: [
        { value: '98.5%', label: 'Field boundary extraction accuracy' },
        { value: '10x', label: 'Faster than traditional field surveying' },
        { value: '24/7', label: 'Dynamic monitoring against unauthorized land use' },
      ],
      caseEyebrow: 'ZCGIS CASE STUDY · UAV + SATELLITE FARMLAND PROTECTION',
      caseTitle: 'Regional Satellite & UAV Arable Land Protection System',
      caseSubtitle:
        'Real-world ZCGIS deployment spanning hundreds of thousands of hectares: automated parcel vectorization, <24h encroachment alerts, and full SK-42 / WGS84 on-premise compatibility.',
      caseStats: ['100% District Coverage', 'Alert Latency: < 24h', 'On-Premise Deployment'],
      caseCta: 'Request Full Case Study',
    },
    projectsPage: {
      eyebrow: 'PROVEN DELIVERIES',
      title: 'ZCGIS Featured Projects',
      subtitle:
        '25+ years of engineering execution across mining 3D surveying, precision agriculture, and enterprise SDI.',
      items: [
        {
          region: 'Kazakhstan · Mining & Infrastructure',
          tag: 'ZCGIS SkyEye® · LiDAR',
          title: 'Open-Pit Mine 3D Photogrammetry & Volumetric Auditing',
          summary:
            'High-precision UAV mapping and airborne LiDAR generating SK-42 3D Tiles for slope stability and cut/fill volume calculations.',
          metrics: ['2 cm Accuracy', 'OGC 3D Tiles', 'SK-42 / WGS84'],
          image: '/images/demo-mine-oblique.jpg',
        },
        {
          region: 'Uzbekistan · Agribusiness & Water',
          tag: 'ZCGIS AgriSense® · Satellite + UAV',
          title: 'Irrigated Farmland Registry & NDVI Crop Health Portal',
          summary:
            'Continuous remote sensing tracking crop vigor, irrigation coverage, and automated field parcel boundaries.',
          metrics: ['98.5% Accuracy', '10x Faster', '24/7 Monitoring'],
          image: '/images/agrisense-case.jpg',
        },
        {
          region: 'Central Asia · Enterprise SDI',
          tag: 'ZCGIS SpaceBase® · On-Premise',
          title: 'Sovereign Spatial Data Infrastructure & Cadastral Hub',
          summary:
            'Air-gapped dual-core SpaceBase® deployment unifying cadastral records, OGC services, and DeepSeek GeoAI search.',
          metrics: ['Air-Gapped On-Prem', 'WMS/WFS/WMTS', 'GeoAI + DeepSeek'],
          image: '/images/spacebase-dashboard.jpg',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'ABOUT ZCGIS GROUP',
      title: '25+ Years of Geospatial Engineering Excellence',
      subtitle:
        'Founded in 1999 and headquartered in Xi’an (50M RMB registered capital), ZCGIS Technology Group unites Class-A surveying, enterprise GIS software, and spatial planning for Central Asia.',
      facts: [
        { label: 'Founded', value: '1999' },
        { label: 'Registered Capital', value: '50M RMB' },
        { label: 'Qualifications', value: 'Triple Class-A' },
        { label: 'Headquarters', value: 'Xi’an, China (Silk Road Hub)' },
      ],
      qualificationsTitle: 'Triple Class-A National Qualifications',
      qualifications: [
        {
          title: 'Surveying & Mapping (Class-A)',
          desc: 'End-to-end aerial photogrammetry, low-altitude UAV, airborne LiDAR, and high-precision topographic engineering.',
        },
        {
          title: 'Territorial & Spatial Planning (Class-A)',
          desc: 'Regional master planning, urban development strategy, and infrastructure spatial design.',
        },
        {
          title: 'Land Planning & Cadastre (Class-A)',
          desc: 'Land resource auditing, arable land protection, and ministerial cadastral information systems.',
        },
      ],
      silkRoadTitle: 'Xi’an — Strategic Gateway to Central Asia',
      silkRoadDesc:
        'Located at the historic starting point of the Silk Road, our Xi’an headquarters enables rapid engineering dispatch and localized on-premise delivery across Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, and Turkmenistan.',
    },
  },
};

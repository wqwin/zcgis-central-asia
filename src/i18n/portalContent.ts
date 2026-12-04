import type { Lang } from './translations';

export interface MegaMenuItem {
  title: string;
  desc: string;
  to: string;
  badge?: string;
}

export interface PortalExtras {
  megaMenu: {
    products: MegaMenuItem[];
    solutions: MegaMenuItem[];
    about: MegaMenuItem[];
  };
  footerLinks: {
    partners: string;
    resources: string;
    news: string;
    careers: string;
    coverageTitle: string;
    countries: string[];
    timezoneNote: string;
  };
  sovereigntyStrip: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; desc: string; badge: string }>;
  };
  partners: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefits: Array<{ title: string; desc: string }>;
    tiers: Array<{ name: string; target: string; perks: string[] }>;
    formTitle: string;
  };
  resources: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadBtn: string;
    items: Array<{
      id: string;
      category: string;
      format: string;
      size: string;
      title: string;
      desc: string;
      highlights: string[];
    }>;
  };
  news: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    allLabel: string;
    readArticle: string;
    closeArticle: string;
    articles: Array<{
      id: string;
      date: string;
      category: string;
      tag: string;
      image: string;
      title: string;
      excerpt: string;
      body: string[];
    }>;
  };
  careers: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    applyBtn: string;
    applyTelegram: string;
    jobs: Array<{
      id: string;
      location: string;
      type: string;
      title: string;
      summary: string;
      requirements: string[];
    }>;
  };
}

export const PORTAL_EXTRAS: Record<Lang, PortalExtras> = {
  ru: {
    megaMenu: {
      products: [
        {
          title: 'ZCGIS SpaceBase®',
          desc: 'Корпоративная платформа пространственных данных (SDI)',
          to: 'products/spacebase',
          badge: 'Флагман',
        },
        {
          title: 'ZCGIS AgriSense®',
          desc: 'Цифровое земледелие, NDVI и охрана пашни',
          to: 'solutions/agrisense',
        },
        {
          title: 'ZCGIS SkyEye®',
          desc: 'БПЛА-аэрофотосъемка, LiDAR и 3D-моделирование',
          to: 'demo',
          badge: '3D-демо',
        },
        {
          title: 'ZCGIS GeoAI®',
          desc: 'ИИ-аналитика ДЗЗ на базе DeepSeek LLM',
          to: 'products/spacebase',
          badge: 'LLM',
        },
      ],
      solutions: [
        {
          title: 'Точное земледелие (AgriSense®)',
          desc: 'Инвентаризация пашни, орошение и контроль NDVI',
          to: 'solutions/agrisense',
          badge: '98.5% точность',
        },
        {
          title: 'Горная отрасль и LiDAR 3D',
          desc: 'Маркшейдерия карьеров, 3D Tiles и объемы выемки',
          to: 'demo',
        },
        {
          title: 'Ведомственные и городские SDI',
          desc: 'Кадастр, закрытый контур и стандарты OGC',
          to: 'products/spacebase',
        },
        {
          title: 'Ресурсы и белые книги',
          desc: 'Спецификации PDF, сертификаты и архитектура',
          to: 'resources',
        },
      ],
      about: [
        {
          title: 'О группе компаний ZCGIS',
          desc: 'С 1999 года · Тройная лицензия Class-A · Сиань',
          to: 'about',
        },
        {
          title: 'Новости и технологии',
          desc: 'Реальные кейсы, продление лицензий и GeoAI',
          to: 'news',
          badge: '5 статей',
        },
        {
          title: 'Партнерам и интеграторам',
          desc: 'Совместные тендеры и дистрибуция в Центральной Азии',
          to: 'partners',
        },
        {
          title: 'Карьера в ZCGIS',
          desc: 'Вакансии в Алматы, Ташкенте и Сиане',
          to: 'careers',
        },
      ],
    },
    footerLinks: {
      partners: 'Партнерам и интеграторам',
      resources: 'Ресурсы и PDF-брошюры',
      news: 'Новости и технологии',
      careers: 'Карьера в ZCGIS',
      coverageTitle: 'Регионы присутствия',
      countries: ['Казахстан', 'Узбекистан', 'Кыргызстан', 'Таджикистан', 'Туркменистан'],
      timezoneNote: 'Поддержка на русском языке · Алматы / Ташкент (UTC+5), ответ в течение 2 часов',
    },
    sovereigntyStrip: {
      eyebrow: 'БЕЗОПАСНОСТЬ И СООТВЕТСТВИЕ СТАНДАРТАМ',
      title: 'Суверенитет данных и инженерная надежность корпоративного класса',
      items: [
        {
          badge: 'Class-A × 3',
          title: 'Тройная высшая квалификация',
          desc: 'Государственные лицензии Class-A в геодезии, территориальном и земельном планировании с 1999 года.',
        },
        {
          badge: 'On-Premise',
          title: '100% закрытый контур',
          desc: 'Локальное развертывание на серверах заказчика без передачи пространственных данных в публичные облака.',
        },
        {
          badge: 'СК-42 / СК-95',
          title: 'Нулевые потери проекции',
          desc: 'Сертифицированная математическая совместимость с WGS84, CGCS2000, СК-42 и СК-95.',
        },
        {
          badge: 'ISO 9001 / 27001',
          title: 'Международный контур качества',
          desc: 'Стандарты управления информационной безопасностью и открытые протоколы OGC WMS/WFS/3D Tiles.',
        },
      ],
    },
    partners: {
      metaTitle: 'Партнерская программа ZCGIS в Центральной Азии — Интеграторам и дистрибьюторам',
      metaDesc:
        'Станьте официальным системным интегратором или дистрибьютором ZCGIS в Казахстане, Узбекистане и Центральной Азии: совместные тендеры, обучение и локальная поддержка.',
      eyebrow: 'ПАРТНЕРСКАЯ ЭКОСИСТЕМА',
      title: 'Партнерам и системным интеграторам в Центральной Азии',
      subtitle:
        'Приглашаем локальные геодезические компании, ИТ-интеграторов и дистрибьюторов БПЛА в Казахстане, Узбекистане, Кыргызстане, Таджикистане и Туркменистане к совместной реализации проектов.',
      benefitsTitle: 'Что получают официальные партнеры ZCGIS',
      benefits: [
        {
          title: 'Совместное участие в тендерах',
          desc: 'Подтверждение тройной квалификации Class-A, подготовка технических разделов ТЗ и защита архитектуры.',
        },
        {
          title: 'Обучение инженеров и сертификация',
          desc: 'Очные и онлайн-тренинги по развертыванию SpaceBase®, обработке LiDAR и настройке GeoAI на русском языке.',
        },
        {
          title: 'Приоритетная маржа и защита сделок',
          desc: 'Регистрация проектов за партнером, гибкое лицензирование On-Premise и совместный маркетинг на выставках.',
        },
        {
          title: 'Выделенная команда из Сианя',
          desc: 'Прямой канал с ГИС-архитекторами ZCGIS и оперативный выезд экспертов на пилотные объекты.',
        },
      ],
      tiers: [
        {
          name: 'Системный интегратор (SI)',
          target: 'ИТ-компании и подрядчики госсектора',
          perks: ['Доступ к SDK и OGC API', 'Совместный пресейл и PoC-стенд', 'Защита зарегистрированной сделки'],
        },
        {
          name: 'Региональный дистрибьютор',
          target: 'Поставщики БПЛА, GNSS и геодезического ПО',
          perks: ['Эксклюзивные условия по региону', 'Демо-лицензии SkyEye® / AgriSense®', 'Совместное участие в выставках'],
        },
      ],
      formTitle: 'Подать заявку на партнерство',
    },
    resources: {
      metaTitle: 'Ресурсы, белые книги и спецификации PDF — ZCGIS',
      metaDesc:
        'Скачайте корпоративную презентацию ZCGIS, архитектурную спецификацию SpaceBase® SDI, матрицу совместимости СК-42/OGC и кейс по охране сельхозугодий.',
      eyebrow: 'ЦЕНТР ДОКУМЕНТАЦИИ',
      title: 'Технические спецификации, белые книги и брошюры',
      subtitle:
        'Готовые инженерные материалы на русском, китайском и английском языках для технического совета, закупок и подготовки ТЗ.',
      downloadBtn: 'Скачать документ',
      items: [
        {
          id: 'zcgis-company-profile',
          category: 'О компании',
          format: 'PDF / Техническое досье',
          size: '4.2 МБ',
          title: 'Корпоративный профиль ZCGIS (1999–2026)',
          desc: 'История группы компаний, уставный капитал 50 млн RMB, тройная лицензия Class-A и инфраструктура хаба в Сиане.',
          highlights: ['25+ лет опыта', 'Тройная лицензия Class-A', 'Проекты в Центральной Азии'],
        },
        {
          id: 'spacebase-sdi-datasheet',
          category: 'Продукты · SDI',
          format: 'Спецификация',
          size: '2.8 МБ',
          title: 'ZCGIS SpaceBase® — Архитектура двойного ядра и требования к серверу',
          desc: 'Подробная схема развертывания в закрытом контуре, матрица поддержки WGS84 / СК-42 / СК-95 и стандартов OGC.',
          highlights: ['WMS / WFS / WMTS / 3D Tiles', 'Закрытый контур On-Premise', 'Интеграция с GeoAI'],
        },
        {
          id: 'agrisense-whitepaper',
          category: 'Решения · Агро',
          format: 'Белая книга',
          size: '3.5 МБ',
          title: 'Цифровое земледелие: замкнутый цикл «Спутники + БПЛА + GeoAI»',
          desc: 'Методика мониторинга орошаемых земель, расчет NDVI/NDWI и кейс автоматического выявления нарушений за < 24 часа.',
          highlights: ['Точность контуров 98.5%', '10x ускорение геодезии', 'Охрана пахотных земель'],
        },
        {
          id: 'skyeye-mining-lidar',
          category: 'Решения · Горная отрасль',
          format: 'Технический гайд',
          size: '3.1 МБ',
          title: 'ZCGIS SkyEye®: БПЛА-фотограмметрия и LiDAR для открытых карьеров',
          desc: 'Стандарты точности до 2 см, построение плотных облаков точек LAS, ортофотопланов DOM и подсчет объемов выемки.',
          highlights: ['Точность до 2 см', 'Форматы OSGB / LAS / 3D Tiles', 'СК-42 маркшейдерия'],
        },
      ],
    },
    news: {
      metaTitle: 'Новости и технологические публикации ZCGIS',
      metaDesc:
        'Технологические статьи, участие в выставках Центральной Азии и инженерные кейсы ZCGIS в области ГИС, БПЛА и GeoAI.',
      eyebrow: 'НОВОСТИ И ЭКСПЕРТИЗА',
      title: 'Технологические новости и события ZCGIS',
      subtitle:
        'Публикации инженеров ZCGIS о внедрении БПЛА-мониторинга, локального GeoAI на базе DeepSeek и стандартов SDI в Центральной Азии.',
      allLabel: 'Все материалы',
      readArticle: 'Читать полностью',
      closeArticle: 'Закрыть статью',
      articles: [
        {
          id: 'zcgis-989-class-a-renewal',
          date: '12.06.2026',
          category: 'Квалификации',
          tag: 'Class-A · Официально',
          image: '/images/spacebase-dashboard.jpg',
          title: 'ZCGIS успешно продлила высшую квалификацию Class-A в сфере территориального планирования',
          excerpt:
            'Министерство природных ресурсов КНР официально утвердило продление лицензии Class-A группы компаний ZCGIS на разработку градостроительных и территориальных планов.',
          body: [
            'Группа компаний ZCGIS (Чжунцэ Информационные Технологии) официально завершила продление высшей квалификации Class-A по территориальному и пространственному планированию согласно уведомлению Министерства природных ресурсов КНР от 9 июня 2026 года.',
            'В условиях ужесточения отраслевых стандартов успешное продление лицензии Class-A подтверждает инженерную надежность, непрерывность бизнеса и соответствие международным требованиям качества ZCGIS.',
            'Объединяя консалтинг в области планирования с собственными ГИС-платформами («Единая карта», SpaceBase®), ZCGIS реализует проекты полного цикла — от разработки планов и реновации территорий до управления пространственными данными и оценки внедрения.',
          ],
        },
        {
          id: 'zcgis-987-uav-ai-land-survey',
          date: '11.06.2026',
          category: 'Технологии',
          tag: 'SkyEye® · GeoAI®',
          image: '/images/agrisense-case.jpg',
          title: 'Применение БПЛА и ИИ-технологий в полевой верификации изменений землепользования',
          excerpt:
            'Сочетание беспилотной аэрофотосъемки, автономных дронопортов и ИИ-дешифрирования трансформирует ежегодный мониторинг земель и охрану пашни.',
          body: [
            'Ежегодный мониторинг изменений землепользования является ключевой основой для охраны пахотных угодий и точного управления природными ресурсами. Традиционные пешие обходы участков отличаются высокими затратами и рисками в горных, лесных и труднодоступных районах.',
            'Технологический контур ZCGIS объединяет БПЛА, сетевые дронопорты, алгоритмы ИИ-распознавания и единую платформу в замкнутый цикл «диспетчеризация — аэросъемка — ИИ-анализ — полевая верификация — формирование отчетности».',
            'Такой подход кратно сокращает сроки обследования обширных территорий и обеспечивает достоверную, проверяемую доказательную базу для земельных ведомств и агрохолдингов.',
          ],
        },
        {
          id: 'zcgis-982-ai-flight-planning',
          date: '17.11.2025',
          category: 'GeoAI',
          tag: 'GeoAI® · БПЛА',
          image: '/images/product-skyeye.jpg',
          title: 'Без слепых зон: ИИ-помощник ZCGIS автоматизирует планирование маршрутов БПЛА',
          excerpt:
            'Интеллектуальный движок планирования полетов автоматически рассчитывает полное покрытие сложных полигонов и рельефа с учетом препятствий.',
          body: [
            'Самый дорогостоящий риск при аэрофотосъемке — обнаружение пропущенных «слепых зон» уже после завершения полета, что требует повторных выездов и увеличивает стоимость проекта.',
            'Новый ИИ-помощник планирования маршрутов ZCGIS переводит искусственный интеллект из вспомогательного инструмента в полноценный «мозг полетных решений»: достаточно обвести на карте полигон любой сложности.',
            'Движок автоматически строит траектории с оптимальным перекрытием кадров и полным охватом рельефа, исключая пропуски данных и сокращая время подготовки полетных миссий.',
          ],
        },
        {
          id: 'zcgis-981-2025-industry-awards',
          date: '11.11.2025',
          category: 'События',
          tag: 'Награды · 2025',
          image: '/images/hero-terrain.jpg',
          title: 'ZCGIS удостоена двойной награды индустрии геоинформатики 2025 года',
          excerpt:
            'На 2-й Китайской конференции по геодезии и ГИС группа ZCGIS признана «Самым динамичным» и «Наиболее быстрорастущим предприятием» отрасли.',
          body: [
            'На 2-й Китайской конференции по геодезии и геоинформатике (Дэцин) группа компаний ZCGIS была отмечена сразу двумя престижными отраслевыми наградами: «Самое динамичное среднее предприятие» и «Наиболее быстрорастущее предприятие 2025 года».',
            'Награды подтверждают устойчивый рост, сильный портфель собственной интеллектуальной собственности и лидерство ZCGIS в направлениях реалистичного 3D-моделирования, маловысотной экономики БПЛА и интеллектуальных ГИС-платформ.',
            'Технологии компании успешно применяются в проектах умных городов, охраны сельхозугодий, управления природными ресурсами и экологического мониторинга.',
          ],
        },
        {
          id: 'zcgis-978-wudu-real-3d-acceptance',
          date: '27.10.2025',
          category: 'Проекты',
          tag: '3D Tiles · Приемка',
          image: '/images/demo-mine-oblique.jpg',
          title: 'Проект создания реалистичной 3D-модели района Уду успешно прошел госприемку',
          excerpt:
            'Экспертная комиссия высоко оценила точность 3D-данных и платформу управления реалистичными трехмерными моделями, созданную командой ZCGIS.',
          body: [
            'Проект создания реалистичной 3D-инфраструктуры района Уду (г. Луннань), выполненный группой компаний ZCGIS, успешно прошел официальную экспертную приемку муниципального управления природных ресурсов.',
            'Экспертная комиссия детально проверила границы охвата, производственный процесс, точность пространственных данных и функциональность платформы управления 3D-данными ZCGIS.',
            'Комиссия единогласно подтвердила полноту результатов, четкую инженерную архитектуру и полное соответствие государственным геодезическим стандартам.',
          ],
        },
      ],
    },
    careers: {
      metaTitle: 'Карьера в ZCGIS — Вакансии в Центральной Азии и Сиане',
      metaDesc:
        'Присоединяйтесь к международной команде ZCGIS: открытые вакансии для ГИС-инженеров, операторов БПЛА/LiDAR и русскоязычных пресейл-архитекторов.',
      eyebrow: 'КАРЬЕРА В ZCGIS',
      title: 'Создавайте геопространственную инфраструктуру будущего',
      subtitle:
        'Мы формируем локальные инженерные команды в Центральной Азии и расширяем международный центр компетенций в Сиане.',
      applyBtn: 'Откликнуться на вакансию',
      applyTelegram: 'Написать HR в Telegram',
      jobs: [
        {
          id: 'gis-impl-almaty',
          location: 'Алматы / Ташкент (Локально)',
          type: 'Полная занятость',
          title: 'Инженер внедрения ГИС и корпоративных баз данных (SDI)',
          summary:
            'Локальное развертывание платформы ZCGIS SpaceBase® у заказчиков, настройка OGC-сервисов и трансформация систем координат СК-42 / WGS84.',
          requirements: [
            'Опыт работы с корпоративными ГИС (PostgreSQL/PostGIS, OGC WMS/WFS)',
            'Свободный русский язык, приветствуется английский или китайский',
            'Готовность к командировкам на объекты в Центральной Азии',
          ],
        },
        {
          id: 'uav-lidar-specialist',
          location: 'Казахстан / Узбекистан (Проектная)',
          type: 'Полная занятость',
          title: 'Инженер БПЛА-аэрофотосъемки и обработки LiDAR',
          summary:
            'Полевое сопровождение аэросъемки карьеров и сельхозугодий, фотограмметрическая обработка DOM/DEM и построение 3D Tiles.',
          requirements: [
            'Опыт обработки данных БПЛА, LiDAR (LAS) и наклонной фотограмметрии',
            'Знание геодезических систем координат СК-42 / СК-95 / WGS84',
            'Опыт взаимодействия с маркшейдерскими или землеустроительными службами',
          ],
        },
        {
          id: 'russian-presales-xian',
          location: 'Сиань, КНР / Гибрид',
          type: 'Полная занятость',
          title: 'Русскоязычный пресейл-архитектор решений ГИС и ДЗЗ',
          summary:
            'Проведение технических демонстраций для заказчиков Центральной Азии, подготовка ТЗ, спецификаций и поддержка партнеров-интеграторов.',
          requirements: [
            'Свободное владение русским и китайским (или английским) языками',
            'Понимание архитектуры WebGIS, 3D Tiles и технологий дистанционного зондирования',
            'Опыт B2B-переговоров и подготовки тендерной документации',
          ],
        },
      ],
    },
  },

  zh: {
    megaMenu: {
      products: [
        {
          title: 'ZCGIS SpaceBase®',
          desc: '企业级空间数据底座平台（双核 SDI）',
          to: 'products/spacebase',
          badge: '旗舰产品',
        },
        {
          title: 'ZCGIS AgriSense®',
          desc: '数字农业、NDVI 遥感与耕地保护',
          to: 'solutions/agrisense',
        },
        {
          title: 'ZCGIS SkyEye®',
          desc: '无人机低空航测、LiDAR 与实景三维',
          to: 'demo',
          badge: '在线 3D',
        },
        {
          title: 'ZCGIS GeoAI®',
          desc: '基于 DeepSeek 大模型的遥感智能解译',
          to: 'products/spacebase',
          badge: '大模型',
        },
      ],
      solutions: [
        {
          title: '数字农业与耕地监测',
          desc: '大尺度地块确权、灌溉调度与非农化监管',
          to: 'solutions/agrisense',
          badge: '98.5% 精度',
        },
        {
          title: '矿山实景三维与 LiDAR',
          desc: '露天矿边坡监测、3D Tiles 与高精度方量测算',
          to: 'demo',
        },
        {
          title: '政企空间数据基础设施 (SDI)',
          desc: '内网闭环部署、地籍登记与 OGC 全标准',
          to: 'products/spacebase',
        },
        {
          title: '技术白皮书与资料下载',
          desc: '产品规格书、三甲资质与 СК-42 兼容手册',
          to: 'resources',
        },
      ],
      about: [
        {
          title: '公司简介与三甲资质',
          desc: '1999 年创立 · 5000 万注册资本 · 西安丝路总部',
          to: 'about',
        },
        {
          title: '新闻与技术动态',
          desc: '甲级资质延续、无人机+AI 与实景三维项目验收',
          to: 'news',
          badge: '5 篇实讯',
        },
        {
          title: '渠道与合作伙伴',
          desc: '中亚本地系统集成商（SI）与代理商赋能计划',
          to: 'partners',
        },
        {
          title: '招纳贤士',
          desc: '中亚本地实施工程师、飞手与西安俄语售前热招',
          to: 'careers',
        },
      ],
    },
    footerLinks: {
      partners: '渠道与合作伙伴',
      resources: '技术白皮书与资料中心',
      news: '新闻与技术动态',
      careers: '招纳贤士',
      coverageTitle: '中亚五国服务覆盖',
      countries: ['哈萨克斯坦', '乌兹别克斯坦', '吉尔吉斯斯坦', '塔吉克斯坦', '土库曼斯坦'],
      timezoneNote: '俄语/中文双语工程支持 · 覆盖阿拉木图/塔什干时间（UTC+5），2 小时内快速响应',
    },
    sovereigntyStrip: {
      eyebrow: '数据主权与合规背书',
      title: '面向中亚政企客户的安全合规与工程级可靠性保障',
      items: [
        {
          badge: '三甲资质',
          title: '国家三项甲级资质背书',
          desc: '1999 年创立，持有测绘、国土空间规划、土地规划三项国家甲级资质，25+ 年大型政企交付经验。',
        },
        {
          badge: '私有化闭环',
          title: '100% 本地内网安全部署',
          desc: '支持客户本地私有服务器全离线部署，核心地理与国土数据完全不出境、不经过第三方公有云。',
        },
        {
          badge: 'СК-42 / СК-95',
          title: '中亚坐标系无损高精度投影',
          desc: '底层数学引擎原生兼容 WGS84、CGCS2000、СК-42 与 СК-95，保障跨系统套合零精度损失。',
        },
        {
          badge: 'ISO 9001 / 27001',
          title: '国际质量与信息安全体系',
          desc: '严格遵循国际信息安全标准与 OGC（WMS/WFS/WMTS/3D Tiles）开放服务协议，避免厂商锁定。',
        },
      ],
    },
    partners: {
      metaTitle: 'ZCGIS 中亚渠道与生态合作伙伴计划',
      metaDesc:
        '诚邀哈萨克斯坦、乌兹别克斯坦及中亚五国本地系统集成商（SI）与测绘代理商加入 ZCGIS 合作伙伴计划，共享联合投标与技术赋能。',
      eyebrow: '中亚生态合作计划',
      title: '携手本地系统集成商与渠道伙伴，共建中亚空间数字底座',
      subtitle:
        '面向哈萨克斯坦、乌兹别克斯坦、吉尔吉斯斯坦、塔吉克斯坦、土库曼斯坦招募本地 IT 集成商、测绘机构及无人机硬件代理商。',
      benefitsTitle: 'ZCGIS 为合作伙伴提供的核心赋能',
      benefits: [
        {
          title: '联合投标与三甲资质背书',
          desc: '提供中策资讯三甲工程业绩证明、俄语技术标书编写支持与架构师联合答辩。',
        },
        {
          title: '俄语技术培训与认证体系',
          desc: '提供 SpaceBase® 私有部署、无人机 LiDAR 数据处理与 GeoAI 调优的全套实战培训。',
        },
        {
          title: '报备保护与高竞争力渠道利润',
          desc: '严格的商机报备保护机制、灵活的私有化授权模式及中亚行业展会联合推广支持。',
        },
        {
          title: '西安总部直连专家团队',
          desc: '专属俄语/中文售前架构师快速对接，重大试点项目支持西安专家快速飞赴现场交付。',
        },
      ],
      tiers: [
        {
          name: '系统集成合作伙伴 (SI)',
          target: '中亚本地政企软件集成商与信息化总包商',
          perks: ['完整 OGC API 与二次开发 SDK', '免费搭建客户 PoC 演示环境', '核心项目报备锁定保护'],
        },
        {
          name: '区域授权代理商',
          target: '本地测绘仪器、无人机及行业软件渠道商',
          perks: ['区域代理价格与返点政策', 'SkyEye® / AgriSense® 演示授权', '联合参与哈/乌矿业与农业展会'],
        },
      ],
      formTitle: '提交合作伙伴入驻申请',
    },
    resources: {
      metaTitle: '技术白皮书、规格书与资料下载中心 — ZCGIS',
      metaDesc:
        '免费获取 ZCGIS 公司介绍手册、SpaceBase® 双核架构规格书、СК-42/OGC 兼容清单及中亚农业/矿业解决方案白皮书。',
      eyebrow: '技术资料与文档中心',
      title: '产品规格书、技术白皮书与企业手册下载',
      subtitle:
        '提供俄语/中文/英文结构化工程资料，便于客户技术评审、方案立项与招标规格书编制。',
      downloadBtn: '下载技术文档',
      items: [
        {
          id: 'zcgis-company-profile',
          category: '企业简介',
          format: '企业手册 / PDF',
          size: '4.2 MB',
          title: '中策资讯科技集团（ZCGIS）企业能力手册（1999–2026）',
          desc: '涵盖集团发展历程、5000 万元注册资本、三项国家甲级资质及西安丝路枢纽中亚服务体系。',
          highlights: ['25+ 年行业沉淀', '三甲资质全覆盖', '中亚本地化交付'],
        },
        {
          id: 'spacebase-sdi-datasheet',
          category: '核心产品 · SDI',
          format: '技术规格书',
          size: '2.8 MB',
          title: 'ZCGIS SpaceBase® 双核架构与私有化服务器部署规格书',
          desc: '详解“资源中心+能力中心”架构、内网闭环部署要求、WGS84/СК-42/СК-95 兼容矩阵与 OGC 服务清单。',
          highlights: ['WMS / WFS / WMTS / 3D Tiles', '私有化闭环部署', 'DeepSeek GeoAI 集成'],
        },
        {
          id: 'agrisense-whitepaper',
          category: '行业方案 · 农业',
          format: '解决方案白皮书',
          size: '3.5 MB',
          title: '数字农业白皮书：“卫星 + 无人机 + GeoAI”耕地保护闭环',
          desc: '深入解析中亚大面积灌区监测、NDVI/NDWI 长势评估及 <24 小时违规占地自动预警案例。',
          highlights: ['98.5% 地块边界精度', '10 倍测绘提效', '7×24 动态耕地保护'],
        },
        {
          id: 'skyeye-mining-lidar',
          category: '行业方案 · 矿业',
          format: '工程技术指南',
          size: '3.1 MB',
          title: 'ZCGIS SkyEye® 露天矿无人机航测与 LiDAR 方量监测指南',
          desc: '说明厘米级精度控制、LAS 激光点云处理、DOM/DEM 生产及 СК-42 坐标系矿山三维建模流程。',
          highlights: ['精度达 2 cm', 'OSGB / LAS / 3D Tiles', 'СК-42 矿山测绘'],
        },
      ],
    },
    news: {
      metaTitle: '新闻动态与前沿技术文章 — ZCGIS 中策资讯',
      metaDesc:
        '关注 ZCGIS 中策资讯在无人机遥感、DeepSeek GeoAI 大模型与中亚空间信息项目中的最新进展。',
      eyebrow: '新闻与技术洞察',
      title: 'ZCGIS 技术动态与中亚业务进展',
      subtitle: '分享 ZCGIS 工程团队在无人机监测、本地化 GeoAI 与中亚行业落地的一线实践。',
      allLabel: '全部动态',
      readArticle: '阅读全文',
      closeArticle: '关闭正文',
      articles: [
        {
          id: 'zcgis-989-class-a-renewal',
          date: '2026-06-12',
          category: '资质荣誉',
          tag: '甲级资质 · 官方公告',
          image: '/images/spacebase-dashboard.jpg',
          title: '中策资讯科技集团有限公司城乡规划（国土空间规划）编制单位甲级资质顺利延续',
          excerpt:
            '根据自然资源部 2026 年第七批规划编制单位甲级资质认定公告，中策资讯科技集团城乡规划（国土空间规划）甲级资质顺利完成延续。',
          body: [
            '近日，中策资讯科技集团有限公司城乡规划（国土空间规划）编制单位甲级资质延续事项已正式完成。根据自然资源部 6 月 9 日发布的《自然资源部关于2026年第七批规划编制单位甲级资质认定的公告》，公司相关资质延续结果已列入公告名单。',
            '在行业过渡安排结束、资质管理要求进一步规范的背景下，中策资讯科技集团顺利完成甲级资质延续，为公司依法合规承接海内外规划编制业务、保持业务连续性和服务稳定性提供了重要支撑。',
            '作为融合规划咨询与信息技术服务的专业机构，中策资讯科技集团围绕国土空间总体规划、详细规划、城市更新、土地综合整治及国土空间规划“一张图”等重点领域，推动规划成果从“编得好”向“用得上、管得住、能更新”延伸。',
          ],
        },
        {
          id: 'zcgis-987-uav-ai-land-survey',
          date: '2026-06-11',
          category: '技术实践',
          tag: 'SkyEye® · GeoAI®',
          image: '/images/agrisense-case.jpg',
          title: '无人机与 AI 辅助技术在国土变更调查外业举证中的应用',
          excerpt:
            '依托无人机、机巢组网与 AI 智能解译，构建“任务调度—影像采集—智能分析—外业举证—成果整理”空地协同作业新模式。',
          body: [
            '国土变更调查是精准摸清土地资源现状底数、严守耕地保护红线的重要抓手。传统人工逐地块实地核查面临图斑多、范围广、山区与复杂地形难以抵达等挑战。',
            '依托无人机、机巢组网、AI 智能解译和一体化业务平台，ZCGIS 构建了“任务调度—影像采集—智能分析—外业举证—成果整理”的协同作业模式。',
            '通过整合无人机作业数据、设备状态和现场环境信息，实现变化图斑导入、航拍核查、影像举证与成果整理全流程有序衔接，大幅提升调查效率与数据精度。',
          ],
        },
        {
          id: 'zcgis-982-ai-flight-planning',
          date: '2025-11-17',
          category: 'GeoAI',
          tag: 'GeoAI® · 智能航线',
          image: '/images/product-skyeye.jpg',
          title: '划定即覆盖，AI 数字人让航线规划再无盲区',
          excerpt:
            '中策资讯推出 AI 智能航线规划数字人，以“划定即生成、协同可编辑、全域无死角”核心能力彻底告别航测漏飞补飞烦恼。',
          body: [
            '无人机航测任务中，返航复核才发现关键区域遗漏导致的“补飞”，往往带来高昂的时间与外业成本。传统依赖人工经验手动拖拽的航线规划方式已难以满足现代高效作业需求。',
            '中策资讯推出的 AI 智能航线规划数字人，以“划定即生成、协同可编辑、全域无死角”的核心能力，将 AI 从辅助工具升级为“飞行决策大脑”。',
            '作业人员只需在地图上框选不规则多边形或含复杂障碍物的目标区，AI 全域覆盖引擎即可自动完成智能航线生成与重叠度优化，保障测绘成果完整无死角。',
          ],
        },
        {
          id: 'zcgis-981-2025-industry-awards',
          date: '2025-11-11',
          category: '资质荣誉',
          tag: '2025 行业双奖',
          image: '/images/hero-terrain.jpg',
          title: '中策资讯科技集团获评 2025 地理信息产业“最具活力中型企业”、“最具成长性企业”',
          excerpt:
            '在第二届中国测绘地理信息大会上，中策资讯凭借自主核心技术与稳健成长实力斩获两项国家级行业权威荣誉。',
          body: [
            '在浙江德清举办的第二届中国测绘地理信息大会上，中策资讯科技集团有限公司凭借在地理信息细分领域的创新活力与市场表现，成功斩获“最具活力中型企业”与“最具成长性企业”两项荣誉称号。',
            '公司持续加大在实景三维建设与应用、低空经济发展、智能化产品与解决方案等方面的投入，形成了自主知识产权的核心技术体系。',
            '相关地理信息技术已深度应用于智慧城市、耕地保护、自然资源管理与生态环境保护等众多领域，为政企客户持续创造高价值。',
          ],
        },
        {
          id: 'zcgis-978-wudu-real-3d-acceptance',
          date: '2025-10-27',
          category: '项目验收',
          tag: '实景三维 · 验收通过',
          image: '/images/demo-mine-oblique.jpg',
          title: '武都区实景三维建设项目顺利通过市级评审验收',
          excerpt:
            '由中策资讯科技集团承接的武都区实景三维项目获专家组高度赞扬，数据成果与实景三维管理平台均符合国家规范并顺利通过验收。',
          body: [
            '近日，陇南市自然资源局组织召开实景三维建设项目评审验收会，中策资讯科技集团有限公司承接的武都区项目顺利通过市级评审验收。',
            '评审专家组详细审查了项目生产范围、基础资料汇编、高精度实景三维数据成果及自研实景三维数据管理平台。',
            '经质询讨论，专家组一致认为项目成果完整、技术思路清晰、数据质量符合国家规范和相关技术规程，对项目数据成果与平台能力给予高度认可。',
          ],
        },
      ],
    },
    careers: {
      metaTitle: '招纳贤士 — 加入 ZCGIS 中亚及西安工程团队',
      metaDesc:
        '加入中策资讯科技集团（ZCGIS）：热招中亚本地 GIS 实施工程师、无人机 LiDAR 测绘专家与西安俄语售前架构师。',
      eyebrow: '招纳贤士 · CAREERS',
      title: '与 25 年地理空间工程领军团队同行',
      subtitle:
        '我们在中亚核心城市建设本地化交付力量，并在西安丝路总部持续扩充国际化 GIS、遥感与 GeoAI 研发及售前团队。',
      applyBtn: '在线投递岗位',
      applyTelegram: 'Telegram 联系招聘',
      jobs: [
        {
          id: 'gis-impl-almaty',
          location: '阿拉木图 / 塔什干（本地驻场）',
          type: '全职',
          title: 'GIS 与空间数据库（SDI）实施工程师',
          summary:
            '负责 ZCGIS SpaceBase® 在中亚客户现场的私有化部署、OGC 服务调优以及 СК-42 / WGS84 数据迁移适配。',
          requirements: [
            '熟悉企业级 GIS 平台及 PostgreSQL/PostGIS、OGC WMS/WFS 标准',
            '俄语流利，具备中文或英语沟通能力优先',
            '适应中亚区域政企项目短期出差与现场交付',
          ],
        },
        {
          id: 'uav-lidar-specialist',
          location: '哈萨克斯坦 / 乌兹别克斯坦（项目制）',
          type: '全职',
          title: '无人机航测与机载 LiDAR 数据处理工程师',
          summary:
            '负责矿区与大型农田项目的无人机外业踏勘、倾斜摄影及 LiDAR 点云（LAS）处理与 DOM/DEM/3D Tiles 生产。',
          requirements: [
            '熟练掌握无人机航测内业处理、倾斜摄影三维建模与 LiDAR 点云滤波分类',
            '熟悉 СК-42 / СК-95 / WGS84 测绘坐标系转换规范',
            '有矿山测量、土地确权或基础设施测绘经验优先',
          ],
        },
        {
          id: 'russian-presales-xian',
          location: '中国·西安总部 / 混合办公',
          type: '全职',
          title: '俄语 GIS / 遥感售前解决方案架构师',
          summary:
            '面向中亚客户提供俄语产品演示、技术方案撰写、标书支持，并赋能当地渠道合作伙伴。',
          requirements: [
            '俄语可作为工作语言，中俄双语流利优先',
            '了解 WebGIS、实景三维、卫星遥感或大模型 GeoAI 行业应用',
            '具备政企 B2B 售前方案设计或海外项目拓展经验',
          ],
        },
      ],
    },
  },

  en: {
    megaMenu: {
      products: [
        {
          title: 'ZCGIS SpaceBase®',
          desc: 'Enterprise Spatial Data Infrastructure (Dual-Core SDI)',
          to: 'products/spacebase',
          badge: 'Flagship',
        },
        {
          title: 'ZCGIS AgriSense®',
          desc: 'Precision Agriculture, NDVI & Farmland Protection',
          to: 'solutions/agrisense',
        },
        {
          title: 'ZCGIS SkyEye®',
          desc: 'UAV Photogrammetry, LiDAR & 3D Modeling',
          to: 'demo',
          badge: '3D Demo',
        },
        {
          title: 'ZCGIS GeoAI®',
          desc: 'DeepSeek LLM Geospatial Intelligence Engine',
          to: 'products/spacebase',
          badge: 'LLM',
        },
      ],
      solutions: [
        {
          title: 'Precision Agriculture (AgriSense®)',
          desc: 'Parcel inventory, irrigation & NDVI monitoring',
          to: 'solutions/agrisense',
          badge: '98.5% Acc.',
        },
        {
          title: 'Mining & Infrastructure 3D LiDAR',
          desc: 'Open-pit surveying, 3D Tiles & cut/fill volumes',
          to: 'demo',
        },
        {
          title: 'Sovereign Enterprise SDI',
          desc: 'Air-gapped cadastre, OGC standards & SK-42',
          to: 'products/spacebase',
        },
        {
          title: 'Resource & Whitepaper Hub',
          desc: 'PDF datasheets, qualifications & architecture',
          to: 'resources',
        },
      ],
      about: [
        {
          title: 'About ZCGIS Group',
          desc: 'Est. 1999 · Triple Class-A · Xi’an Silk Road Hub',
          to: 'about',
        },
        {
          title: 'News & Tech Insights',
          desc: 'Qualification renewals, UAV+AI & 3D acceptances',
          to: 'news',
          badge: '5 Articles',
        },
        {
          title: 'Partners & Integrators',
          desc: 'Central Asia SI joint bidding & distributor program',
          to: 'partners',
        },
        {
          title: 'Careers at ZCGIS',
          desc: 'Open roles in Almaty, Tashkent & Xi’an HQ',
          to: 'careers',
        },
      ],
    },
    footerLinks: {
      partners: 'Partners & Integrators',
      resources: 'Resources & Whitepapers',
      news: 'News & Tech Insights',
      careers: 'Careers at ZCGIS',
      coverageTitle: 'Regional Coverage',
      countries: ['Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan'],
      timezoneNote: 'Russian & English Engineering Support · Almaty / Tashkent (UTC+5), <2h response',
    },
    sovereigntyStrip: {
      eyebrow: 'SECURITY, COMPLIANCE & DATA SOVEREIGNTY',
      title: 'Enterprise-Grade Data Sovereignty & Certified Engineering Trust',
      items: [
        {
          badge: 'Class-A × 3',
          title: 'Triple Class-A Qualifications',
          desc: 'Highest national qualifications in surveying, spatial planning, and land planning since 1999.',
        },
        {
          badge: 'On-Premise',
          title: '100% Air-Gapped Deployment',
          desc: 'Deploy fully inside customer private servers with zero spatial data leaving national borders.',
        },
        {
          badge: 'SK-42 / SK-95',
          title: 'Lossless Coordinate Precision',
          desc: 'Mathematically verified compatibility across WGS84, CGCS2000, SK-42, and SK-95 datums.',
        },
        {
          badge: 'ISO 9001 / 27001',
          title: 'Open OGC Interoperability',
          desc: 'Enterprise security governance paired with open OGC WMS, WFS, WMTS, and 3D Tiles standards.',
        },
      ],
    },
    partners: {
      metaTitle: 'ZCGIS Central Asia Partner Program — System Integrators & Distributors',
      metaDesc:
        'Partner with ZCGIS across Kazakhstan, Uzbekistan, and Central Asia: joint bidding support, technical certification, and deal registration.',
      eyebrow: 'PARTNER ECOSYSTEM',
      title: 'Partner with ZCGIS Across Central Asia',
      subtitle:
        'We collaborate with local system integrators, surveying firms, and UAV distributors in Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, and Turkmenistan.',
      benefitsTitle: 'Partner Enablement & Commercial Benefits',
      benefits: [
        {
          title: 'Joint Bidding & Credential Backing',
          desc: 'Leverage ZCGIS Triple Class-A credentials, technical RFP drafting, and joint architecture defense.',
        },
        {
          title: 'Engineer Certification & Training',
          desc: 'Hands-on training in Russian and English for SpaceBase® deployment, LiDAR processing, and GeoAI.',
        },
        {
          title: 'Deal Registration & Attractive Margins',
          desc: 'Protected project registration, flexible on-premise licensing, and co-marketing at regional expos.',
        },
        {
          title: 'Direct Xi’an Engineering Support',
          desc: 'Dedicated GIS architects and rapid on-site dispatch from our Silk Road headquarters.',
        },
      ],
      tiers: [
        {
          name: 'System Integrator (SI)',
          target: 'Enterprise IT contractors & gov-tech integrators',
          perks: ['Full OGC API & SDK access', 'Dedicated PoC sandbox setup', 'Protected deal registration'],
        },
        {
          name: 'Regional Distributor',
          target: 'UAV, GNSS & geospatial software resellers',
          perks: ['Regional commercial terms', 'Demo licenses for SkyEye® / AgriSense®', 'Co-exhibiting at regional expos'],
        },
      ],
      formTitle: 'Apply to Become a ZCGIS Partner',
    },
    resources: {
      metaTitle: 'Technical Datasheets, Whitepapers & Brochures — ZCGIS',
      metaDesc:
        'Download ZCGIS Company Profile, SpaceBase® SDI Architecture Spec, SK-42/OGC compatibility guide, and AgriSense® whitepapers.',
      eyebrow: 'RESOURCE CENTER',
      title: 'Technical Datasheets, Whitepapers & Brochures',
      subtitle:
        'Engineering-grade documentation in Russian, Chinese, and English built for technical reviews and RFP preparation.',
      downloadBtn: 'Download Document',
      items: [
        {
          id: 'zcgis-company-profile',
          category: 'Corporate',
          format: 'Company Profile',
          size: '4.2 MB',
          title: 'ZCGIS Group Corporate Profile (1999–2026)',
          desc: '25+ years heritage, 50M RMB registered capital, Triple Class-A qualifications, and Xi’an Silk Road Hub.',
          highlights: ['Founded 1999', 'Triple Class-A', 'Central Asia Delivery'],
        },
        {
          id: 'spacebase-sdi-datasheet',
          category: 'Product · SDI',
          format: 'Technical Spec',
          size: '2.8 MB',
          title: 'ZCGIS SpaceBase® Dual-Core Architecture & Server Sizing Guide',
          desc: 'Air-gapped on-premise deployment blueprint, WGS84/SK-42/SK-95 projection matrix, and OGC service list.',
          highlights: ['WMS / WFS / WMTS / 3D Tiles', 'On-Premise Sovereignty', 'DeepSeek GeoAI'],
        },
        {
          id: 'agrisense-whitepaper',
          category: 'Solution · AgTech',
          format: 'Whitepaper',
          size: '3.5 MB',
          title: 'Precision Agriculture: Closed-Loop Satellite + UAV + GeoAI Workflow',
          desc: 'Methodology for irrigated farmland auditing, NDVI/NDWI analytics, and <24h encroachment alerting.',
          highlights: ['98.5% Boundary Accuracy', '10x Faster Surveying', '24/7 Land Protection'],
        },
        {
          id: 'skyeye-mining-lidar',
          category: 'Solution · Mining',
          format: 'Engineering Guide',
          size: '3.1 MB',
          title: 'ZCGIS SkyEye®: UAV Photogrammetry & Airborne LiDAR for Open-Pit Mines',
          desc: '2 cm accuracy workflows, dense LAS point clouds, DOM/DEM generation, and SK-42 volumetric auditing.',
          highlights: ['Up to 2 cm Accuracy', 'OSGB / LAS / 3D Tiles', 'SK-42 Surveying'],
        },
      ],
    },
    news: {
      metaTitle: 'News & Engineering Insights — ZCGIS',
      metaDesc:
        'Latest technical articles, Central Asia milestones, and GeoAI breakthroughs from ZCGIS Technology Group.',
      eyebrow: 'NEWS & INSIGHTS',
      title: 'ZCGIS Tech Insights & Regional Updates',
      subtitle:
        'Engineering briefings on UAV remote sensing, on-premise DeepSeek GeoAI, and enterprise SDI across Central Asia.',
      allLabel: 'All Articles',
      readArticle: 'Read full article',
      closeArticle: 'Close article',
      articles: [
        {
          id: 'zcgis-989-class-a-renewal',
          date: 'Jun 12, 2026',
          category: 'Credentials',
          tag: 'Class-A · Official',
          image: '/images/spacebase-dashboard.jpg',
          title: 'ZCGIS Officially Renews Class-A Territorial & Spatial Planning Qualification',
          excerpt:
            'The Ministry of Natural Resources approved the renewal of ZCGIS Group’s top-tier Class-A urban and territorial planning qualification.',
          body: [
            'ZCGIS Technology Group has officially completed the renewal of its Class-A Urban and Territorial Spatial Planning qualification, as announced by the Ministry of Natural Resources on June 9, 2026.',
            'Under stricter regulatory standards following the industry transition period, this renewal reinforces ZCGIS’s engineering continuity, regulatory compliance, and long-term delivery reliability.',
            'Combining spatial planning expertise with proprietary GIS platforms ("One Map" & SpaceBase®), ZCGIS delivers end-to-end urban renewal, land consolidation, and digital spatial governance.',
          ],
        },
        {
          id: 'zcgis-987-uav-ai-land-survey',
          date: 'Jun 11, 2026',
          category: 'Technology',
          tag: 'SkyEye® · GeoAI®',
          image: '/images/agrisense-case.jpg',
          title: 'UAV & AI-Assisted Verification in National Land-Use Change Surveys',
          excerpt:
            'Autonomous UAV docks and GeoAI interpretation transform field verification into a closed-loop air-ground workflow for farmland protection.',
          body: [
            'Annual land-use change surveys are essential for safeguarding arable land and managing natural resources. Traditional manual field inspections face high labor costs and safety risks across mountainous or remote terrain.',
            'ZCGIS integrates UAVs, automated drone docks, AI interpretation, and a unified operations platform into a seamless workflow: task dispatch → aerial capture → AI analysis → field verification → reporting.',
            'This air-ground synergy accelerates large-scale parcel verification while delivering auditable, high-precision evidence for land authorities and enterprise operators.',
          ],
        },
        {
          id: 'zcgis-982-ai-flight-planning',
          date: 'Nov 17, 2025',
          category: 'GeoAI',
          tag: 'GeoAI® · UAV Routing',
          image: '/images/product-skyeye.jpg',
          title: 'Zero Blind Spots: ZCGIS AI Digital Assistant Automates UAV Flight Planning',
          excerpt:
            'Draw any irregular polygon on the map and let ZCGIS’s AI coverage engine compute obstacle-aware, blind-spot-free UAV missions.',
          body: [
            'Discovering missed coverage gaps after a UAV survey returns to base forces costly re-flights and delays project delivery.',
            'ZCGIS’s AI Flight Planning Digital Assistant elevates AI into an intelligent flight decision engine: operators simply sketch an irregular polygon or obstacle-heavy zone on the map.',
            'The full-coverage engine automatically optimizes flight lines, overlap ratios, and terrain clearance, eliminating data gaps and slashing mission prep time.',
          ],
        },
        {
          id: 'zcgis-981-2025-industry-awards',
          date: 'Nov 11, 2025',
          category: 'Honors',
          tag: '2025 Dual Awards',
          image: '/images/hero-terrain.jpg',
          title: 'ZCGIS Wins 2025 Most Dynamic & Fastest-Growing Geospatial Enterprise Awards',
          excerpt:
            'At the 2nd China Surveying & GIS Conference, ZCGIS Group earned dual national honors for innovation vitality and sustained growth.',
          body: [
            'At the 2nd China Surveying and Geographic Information Conference in Deqing, ZCGIS Technology Group was honored with both the "Most Dynamic Mid-Sized Enterprise" and "Most High-Growth Enterprise" awards for 2025.',
            'The dual recognition reflects ZCGIS’s sustained R&D investment in Real-Scene 3D, low-altitude UAV ecosystems, and intelligent geospatial platforms backed by proprietary IP.',
            'These technologies are actively deployed across smart cities, arable land protection, natural resource governance, and environmental monitoring.',
          ],
        },
        {
          id: 'zcgis-978-wudu-real-3d-acceptance',
          date: 'Oct 27, 2025',
          category: 'Projects',
          tag: '3D Tiles · Acceptance',
          image: '/images/demo-mine-oblique.jpg',
          title: 'Wudu District Real-Scene 3D Construction Project Passes Municipal Acceptance',
          excerpt:
            'Review experts praised ZCGIS’s high-precision 3D spatial deliverables and proprietary 3D data management platform.',
          body: [
            'The Wudu District Real-Scene 3D Construction Project delivered by ZCGIS Technology Group has officially passed municipal expert review and acceptance organized by the Longnan Natural Resources Bureau.',
            'The panel inspected production coverage, technical workflows, spatial data accuracy, and ZCGIS’s Real-Scene 3D Data Management Platform.',
            'Reviewers unanimously confirmed complete deliverables, rigorous methodology, and full compliance with national geospatial standards.',
          ],
        },
      ],
    },
    careers: {
      metaTitle: 'Careers at ZCGIS — Central Asia & Xi’an Openings',
      metaDesc:
        'Join ZCGIS Technology Group: open roles for Central Asia GIS Implementation Engineers, UAV/LiDAR Specialists, and Russian Pre-Sales Architects.',
      eyebrow: 'CAREERS AT ZCGIS',
      title: 'Build the Next Generation of Geospatial Infrastructure',
      subtitle:
        'We are growing local delivery teams across Central Asia alongside our international R&D headquarters in Xi’an.',
      applyBtn: 'Apply for Role',
      applyTelegram: 'Message HR on Telegram',
      jobs: [
        {
          id: 'gis-impl-almaty',
          location: 'Almaty / Tashkent (Local)',
          type: 'Full-time',
          title: 'Enterprise GIS & SDI Implementation Engineer',
          summary:
            'Lead on-premise SpaceBase® deployments, OGC service tuning, and SK-42 / WGS84 datum migrations for regional clients.',
          requirements: [
            'Hands-on experience with enterprise GIS, PostgreSQL/PostGIS, and OGC WMS/WFS',
            'Fluent Russian; English or Chinese is a strong plus',
            'Willingness for regional project travel across Central Asia',
          ],
        },
        {
          id: 'uav-lidar-specialist',
          location: 'Kazakhstan / Uzbekistan (Field)',
          type: 'Full-time',
          title: 'UAV Photogrammetry & Airborne LiDAR Specialist',
          summary:
            'Execute mining and agricultural UAV surveys, process LAS point clouds, and produce centimeter-grade DOM/DEM/3D Tiles.',
          requirements: [
            'Experience with UAV photogrammetry, oblique 3D modeling, and LiDAR classification',
            'Strong command of SK-42, SK-95, and WGS84 surveying transformations',
            'Background in mine surveying or land cadastre projects',
          ],
        },
        {
          id: 'russian-presales-xian',
          location: 'Xi’an HQ / Hybrid',
          type: 'Full-time',
          title: 'Russian-Speaking GIS & Remote Sensing Pre-Sales Architect',
          summary:
            'Deliver live technical demos, author bilingual RFP responses, and enable Central Asian system integrator partners.',
          requirements: [
            'Fluent Russian plus Chinese or English working proficiency',
            'Solid grasp of WebGIS, 3D Tiles, remote sensing, or GeoAI workflows',
            'Experience in B2B technical pre-sales or international tender delivery',
          ],
        },
      ],
    },
  },
};

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  Clock,
  X,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { applySeoMeta } from '../lib/seo';
import { CHANNELS, trackGoal } from '../lib/analytics';
import { LeadForm } from '../components/LeadForm';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';
import { useSiteSettings } from '../lib/siteSettings';

const CONSOLE_COPY = {
  ru: {
    hudBrand: 'ZCGIS · GEOSPATIAL',
    hudXian: "XI'AN HQ: 34.26°N 108.94°E",
    hudCa: 'CENTRAL ASIA: 43.22°N 76.85°E',
    hudCrs: 'WGS84 · CGCS2000 · СК-42 · СК-95',
    hudSync: 'UTC+5 · ЦЕНТРАЛЬНАЯ АЗИЯ',
    playChip: 'Смотреть фильм о компании 0:24',
    modalTitle: 'ZCGIS — Геопространственные технологии «Космос–Воздух–Земля»',
    placeholderNote:
      'Загрузите ссылку на MP4 или YouTube в разделе «Настройки видео и SEO» (/admin), чтобы воспроизводить ваш корпоративный ролик здесь.',
    credentialsTitle: '25 лет специализации в пространственных данных',
    credentialsBody:
      'Группа компаний ZCGIS (Сиань) объединяет три высшие лицензии Class-A, технологии БПЛА-аэрофотосъемки и ИИ-аналитики, создавая надежную геопространственную инфраструктуру с локальным развертыванием для госорганов, горнодобывающей и аграрной отраслей Центральной Азии.',
    credentialsRows: [
      { title: 'Основана в 1999 г.', meta: '25+ лет в ГИС и геодезии' },
      { title: 'Уставный капитал 50 млн ¥', meta: 'Устойчивая группа компаний' },
      { title: 'Тройная лицензия Class-A', meta: 'Геодезия · Планирование · Кадастр' },
      { title: 'Штаб-квартира в Сиане', meta: 'Узел Шелкового пути для 5 стран ЦА' },
    ],
    railHint: 'Листайте горизонтально · 4 ключевых модуля',
    moduleBadges: [
      'MOD-01 · 3D TILES / OGC',
      'MOD-02 · NDVI / EO',
      'MOD-03 · UAV / LIDAR',
      'MOD-04 · GEOAI / LLM',
    ],
    solutionsEyebrow: 'ОТРАСЛЕВЫЕ РЕШЕНИЯ',
    solutionsTitle: 'Цифровая инфраструктура для ключевых отраслей Центральной Азии',
    solutions: [
      {
        title: 'Точное земледелие',
        desc: 'Спутниковый NDVI-мониторинг, учет полей и контроль орошения',
        image: '/images/agrisense-hero.jpg',
        route: 'solutions/agrisense',
        span: 'lg:col-span-7',
      },
      {
        title: 'Горная отрасль и инфраструктура',
        desc: 'БПЛА-фотограмметрия, LiDAR и расчет объемов выработки',
        image: '/images/demo-mine-oblique.jpg',
        route: 'demo',
        span: 'lg:col-span-5',
      },
      {
        title: 'Природные ресурсы и кадастр',
        desc: 'Единые базы пространственных данных (СК-42 / СК-95 / WGS84)',
        image: '/images/agrisense-case.jpg',
        route: 'products/spacebase',
        span: 'lg:col-span-5',
      },
      {
        title: 'Умный город и 3D-двойники',
        desc: 'Реалистичные 3D-модели городов и управление инженерными сетями',
        image: '/images/preview-webgis.jpg',
        route: 'projects',
        span: 'lg:col-span-7',
      },
    ],
    featuredEyebrow: 'ЗНАКОВЫЙ ПРОЕКТ',
    featuredTitle: 'Сдача проекта 3D-моделирования реальной местности Уду',
    featuredDesc:
      'Комплексное объединение наклонной аэрофотосъемки и воздушного LiDAR для построения высокоточной 3D-основы горного города, поддержки градостроительства и геомониторинга.',
    featuredDemoBtn: 'Открыть 3D-демо',
    featuredMoreBtn: 'Все проекты',
    newsEyebrow: 'НОВОСТИ КОМПАНИИ',
    newsTitle: 'Последние публикации',
    newsAll: 'Все новости',
    sovereigntyLine: 'Суверенитет данных · Закрытый контур и локальное развертывание на серверах заказчика',
    inquiryEyebrow: 'ПРЯМАЯ СВЯЗЬ',
    hqLabel: 'Штаб-квартира в Сиане',
    hqValue: 'КНР, г. Сиань, р-н Яньта, ул. Тайбай Наньлу 139, Ronghe Cloud Center, 16 эт.',
    imLabel: 'Мессенджеры для быстрой связи',
    imValue: 'Telegram / WhatsApp · @zcgis_official',
    tzLabel: 'Часовой пояс поддержки',
    tzValue: 'UTC+5 — оперативный ответ в рабочие часы стран Центральной Азии',
  },
  zh: {
    hudBrand: 'ZCGIS · 地理空间控制台',
    hudXian: "XI'AN HQ: 34.26°N 108.94°E",
    hudCa: 'CENTRAL ASIA: 43.22°N 76.85°E',
    hudCrs: 'WGS84 · CGCS2000 · СК-42 · СК-95',
    hudSync: 'UTC+5 · 中亚五国实时对接',
    playChip: '观看企业宣传片 0:24',
    modalTitle: 'ZCGIS 中策资讯 — “空天地”一体化空间智能宣传片',
    placeholderNote:
      '可在 /admin 后台「视频与 SEO 设置」中填入企业 MP4 或视频嵌入链接，保存后此处将自动播放真实宣传片。',
    credentialsTitle: '25 年，只做空间数据这一件事',
    credentialsBody:
      '中策资讯科技集团深耕测绘地理信息与空间智能领域，依托西安丝绸之路经济带区位优势与三甲全资质体系，为中亚各国政府机构、矿业能源及现代农业企业提供高可靠、可本地化部署的空间数字基础设施。',
    credentialsRows: [
      { title: '1999 成立', meta: '深耕行业 25 年' },
      { title: '注册资本 5000 万元', meta: '集团化稳健运营' },
      { title: '测绘·国土空间规划·土地规划 三项甲级', meta: '最高等级资质' },
      { title: '西安总部 辐射中亚五国', meta: '丝路空间信息枢纽' },
    ],
    railHint: '横向浏览 4 大核心平台模块',
    moduleBadges: [
      'MOD-01 · 3D TILES / OGC',
      'MOD-02 · NDVI / EO',
      'MOD-03 · UAV / LIDAR',
      'MOD-04 · GEOAI / LLM',
    ],
    solutionsEyebrow: '行业解决方案',
    solutionsTitle: '赋能中亚关键基础设施与资源管理',
    solutions: [
      {
        title: '精准农业',
        desc: '多光谱卫星 NDVI 监测、地块边界识别与灌溉决策',
        image: '/images/agrisense-hero.jpg',
        route: 'solutions/agrisense',
        span: 'lg:col-span-7',
      },
      {
        title: '矿山与基础设施',
        desc: '无人机倾斜摄影、机载 LiDAR 点云与方量自动化测算',
        image: '/images/demo-mine-oblique.jpg',
        route: 'demo',
        span: 'lg:col-span-5',
      },
      {
        title: '自然资源与国土',
        desc: '兼容 СК-42 / СК-95 / WGS84 的企业级空间数据底座',
        image: '/images/agrisense-case.jpg',
        route: 'products/spacebase',
        span: 'lg:col-span-5',
      },
      {
        title: '智慧城市',
        desc: '高精度实景三维底座与城市数字孪生治理',
        image: '/images/preview-webgis.jpg',
        route: 'projects',
        span: 'lg:col-span-7',
      },
    ],
    featuredEyebrow: '标杆项目',
    featuredTitle: '武都实景三维项目顺利通过验收',
    featuredDesc:
      '采用倾斜摄影测量与机载激光雷达融合技术，完成复杂山地城市高精度实景三维底座建设，全面支撑城市规划与地质灾害监测。',
    featuredDemoBtn: '体验 3D 在线演示',
    featuredMoreBtn: '查看全部案例',
    newsEyebrow: '企业动态',
    newsTitle: '最新资讯',
    newsAll: '查看全部动态',
    sovereigntyLine: '数据不出境 · 支持客户本地服务器闭环部署',
    inquiryEyebrow: '项目咨询',
    hqLabel: '西安总部',
    hqValue: '中国陕西省西安市雁塔区太白南路139号荣禾云图中心16层',
    imLabel: '即时通讯',
    imValue: 'Telegram / WhatsApp · @zcgis_official',
    tzLabel: '服务时区',
    tzValue: 'UTC+5 响应（中亚五国工作时间实时对接）',
  },
  en: {
    hudBrand: 'ZCGIS · GEOSPATIAL',
    hudXian: "XI'AN HQ: 34.26°N 108.94°E",
    hudCa: 'CENTRAL ASIA: 43.22°N 76.85°E',
    hudCrs: 'WGS84 · CGCS2000 · SK-42 · SK-95',
    hudSync: 'UTC+5 · CENTRAL ASIA DESK',
    playChip: 'Watch Corporate Film 0:24',
    modalTitle: 'ZCGIS — Space–Air–Ground Geospatial Engineering Reel',
    placeholderNote:
      'Paste an MP4 or YouTube embed URL in /admin → Video & SEO Settings to stream your corporate film here.',
    credentialsTitle: '25 Years Dedicated to Spatial Data Infrastructure',
    credentialsBody:
      'Founded in 1999 in Xi’an with Triple Class-A qualifications, ZCGIS delivers sovereign, on-premise 3D WebGIS, UAV photogrammetry, and GeoAI platforms for governments, mining operators, and agribusiness across Central Asia.',
    credentialsRows: [
      { title: 'Founded in 1999', meta: '25+ years in GIS & surveying' },
      { title: '50M RMB Registered Capital', meta: 'Enterprise-grade stability' },
      { title: 'Triple Class-A Licenses', meta: 'Surveying · Spatial & Land Planning' },
      { title: 'Xi’an Silk Road Hub', meta: 'Serving all 5 Central Asian nations' },
    ],
    railHint: 'Scroll horizontally · 4 core platform modules',
    moduleBadges: [
      'MOD-01 · 3D TILES / OGC',
      'MOD-02 · NDVI / EO',
      'MOD-03 · UAV / LIDAR',
      'MOD-04 · GEOAI / LLM',
    ],
    solutionsEyebrow: 'INDUSTRY SOLUTIONS',
    solutionsTitle: 'Powering Critical Infrastructure & Resource Management',
    solutions: [
      {
        title: 'Precision Agriculture',
        desc: 'Multispectral NDVI monitoring, parcel extraction & irrigation insights',
        image: '/images/agrisense-hero.jpg',
        route: 'solutions/agrisense',
        span: 'lg:col-span-7',
      },
      {
        title: 'Mining & Infrastructure',
        desc: 'UAV photogrammetry, LiDAR point clouds & volumetric analysis',
        image: '/images/demo-mine-oblique.jpg',
        route: 'demo',
        span: 'lg:col-span-5',
      },
      {
        title: 'Natural Resources & Cadastre',
        desc: 'Enterprise SDI supporting SK-42, SK-95, WGS84 & OGC standards',
        image: '/images/agrisense-case.jpg',
        route: 'products/spacebase',
        span: 'lg:col-span-5',
      },
      {
        title: 'Smart Cities & 3D Twins',
        desc: 'Real-scene 3D urban mesh modeling and infrastructure governance',
        image: '/images/preview-webgis.jpg',
        route: 'projects',
        span: 'lg:col-span-7',
      },
    ],
    featuredEyebrow: 'FEATURED PROJECT',
    featuredTitle: 'Wudu Real-Scene 3D Mapping Project Passes Acceptance',
    featuredDesc:
      'Combining oblique photogrammetry and airborne LiDAR to build a centimeter-grade 3D foundation for mountainous urban planning and geological hazard monitoring.',
    featuredDemoBtn: 'Launch 3D Demo',
    featuredMoreBtn: 'All Projects',
    newsEyebrow: 'COMPANY NEWS',
    newsTitle: 'Latest Updates',
    newsAll: 'All News',
    sovereigntyLine: 'Data Sovereignty · On-Premise Private Server Deployment',
    inquiryEyebrow: 'DIRECT CONTACT',
    hqLabel: 'Xi’an Headquarters',
    hqValue: '16F, Ronghe Cloud Center, 139 Taibai South Rd, Yanta District, Xi’an, China',
    imLabel: 'Instant Messaging',
    imValue: 'Telegram / WhatsApp · @zcgis_official',
    tzLabel: 'Support Window',
    tzValue: 'UTC+5 response aligned with Central Asia business hours',
  },
};

export const HomePage: React.FC = () => {
  const { lang, t, pathFor } = useLang();
  const db = useCmsDatabase();
  const settings = useSiteSettings();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  const copy = CONSOLE_COPY[lang];

  useEffect(() => {
    const tdk = settings.tdk[lang];
    applySeoMeta(lang, '', tdk.title || t.meta.homeTitle, tdk.description || t.meta.homeDesc);
    if (tdk.keywords) {
      let kw = document.head.querySelector<HTMLMetaElement>('meta[name="keywords"]');
      if (!kw) {
        kw = document.createElement('meta');
        kw.name = 'keywords';
        document.head.appendChild(kw);
      }
      kw.content = tdk.keywords;
    }
  }, [lang, t, settings]);

  const latestNews = db.news.slice(0, 3).map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      date: entry.date,
      tag: entry.tag,
      title: loc.title,
    };
  });

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: direction === 'left' ? -400 : 400,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex flex-col">
      {/* 1. Geospatial-Console Full-Bleed Hero (Crisp HD Aerial + Coordinate HUD + Map Grid Hairlines) */}
      <section className="relative bg-[#00142F] text-white overflow-hidden md:min-h-[86vh] flex flex-col justify-between">
        {/* Background Media Layer */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {/* Desktop Optional Muted Looping Video (>=768px ONLY, never mounted on mobile) */}
          {settings.heroBgVideoUrl ? (
            <video
              key={settings.heroBgVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/hero-skycurtain-hd.jpg"
              className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-100"
            >
              <source src={settings.heroBgVideoUrl} type="video/mp4" />
            </video>
          ) : null}

          {/* Native HD Aerial Photograph (100% Sharp, Zero Blur) */}
          <img
            src="/images/hero-skycurtain-hd.jpg"
            alt="ZCGIS Central Asia aerial terrain photography"
            className={`absolute inset-0 w-full h-full object-cover object-center ${
              settings.heroBgVideoUrl ? 'md:hidden opacity-100' : 'opacity-100'
            }`}
            loading="eager"
            decoding="async"
          />

          {/* Directional Scrim + Subtle Geospatial Map Grid Hairlines */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00142F]/85 via-[#0F294A]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00142F]/85 via-transparent to-[#00142F]/35" />
          <div className="absolute inset-0 map-grid-overlay" />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-7 md:pt-8 md:pb-8 flex-1 flex flex-col justify-between gap-10">
          {/* Top Technical Coordinate HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 rounded-md bg-[#0F294A]/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-200 tracking-wider tabular-coords">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[#7DD3FC] font-bold">{copy.hudBrand}</span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span>{copy.hudXian}</span>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="hidden md:inline">{copy.hudCa}</span>
            </div>
            <div className="text-slate-200/90 font-semibold">{copy.hudCrs}</div>
          </div>

          {/* Lower Editorial Block + Compact Frosted Play Chip */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6 pb-4 mt-auto">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-widest text-[#7DD3FC] mb-4">
                {t.hero.eyebrow}
              </p>

              <h1 className="text-[26px] leading-[1.22] sm:text-4xl lg:text-[48px] lg:leading-[1.12] font-extrabold tracking-tight text-white">
                {t.hero.h1}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {t.hero.subtitle}
              </p>

              {/* CTAs: w-full stacked on mobile (<768px), inline on desktop */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6">
                <Link
                  to={pathFor('demo')}
                  onClick={() => trackGoal('open_3d_demo', { lang, source: 'hero' })}
                  className="w-full sm:w-auto btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white"
                >
                  <Box className="w-4 h-4 shrink-0" />
                  <span>{t.hero.primaryCta}</span>
                </Link>
                <a
                  href={CHANNELS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGoal('click_telegram', { lang, source: 'hero' })}
                  className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 sm:px-2 sm:py-2 rounded-lg border border-white/25 sm:border-transparent bg-white/10 sm:bg-transparent text-white hover:text-[#7DD3FC] font-semibold text-sm transition-colors min-w-fit whitespace-nowrap"
                >
                  <Send className="w-4 h-4 text-[#00A8E8] shrink-0" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Bottom-Right Frosted Video Trigger Chip */}
            <div className="self-start lg:self-end">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#0F294A]/75 hover:bg-[#0F294A] backdrop-blur-md border border-white/20 hover:border-[#00A8E8]/60 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span className="w-6 h-6 rounded-full bg-[#00A8E8]/20 text-[#00A8E8] flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>{copy.playChip}</span>
              </button>
            </div>
          </div>

          {/* Bottom Hairline Telemetry Strip (No Scroll-Down Chevron) */}
          <div className="border-t border-white/20 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs tabular-coords">
            <p className="text-slate-200/80 tracking-wide">
              {t.hero.telemetry.join(' · ')}
            </p>
            <span className="text-[11px] font-semibold text-[#7DD3FC]/90 tracking-wider whitespace-nowrap">
              {copy.hudSync}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Credentials Band (#FFFFFF) */}
      <section id="credentials" className="bg-white py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F294A] tracking-tight leading-tight">
                {copy.credentialsTitle}
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#64748B] leading-relaxed max-w-xl">
                {copy.credentialsBody}
              </p>
            </div>

            <div className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
              {copy.credentialsRows.map((row) => (
                <div
                  key={row.title}
                  className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4"
                >
                  <span className="font-heading text-base sm:text-lg font-bold text-[#0F294A]">
                    {row.title}
                  </span>
                  <span className="text-xs sm:text-sm text-[#64748B] whitespace-nowrap">
                    {row.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Scrolling Product Rail (#F4F7FA) */}
      <section id="products" className="bg-[#F4F7FA] py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-2">
                {t.homeProducts.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F294A] tracking-tight">
                {t.homeProducts.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#64748B] tracking-wide">{copy.railHint}</span>
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollRail('left')}
                  aria-label="Scroll products left"
                  className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:border-[#00A8E8] hover:text-[#00A8E8] text-[#0F294A] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail('right')}
                  aria-label="Scroll products right"
                  className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:border-[#00A8E8] hover:text-[#00A8E8] text-[#0F294A] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 no-scrollbar"
          >
            {t.homeProducts.items.map((product, idx) => (
              <article
                key={product.id}
                className="min-w-[295px] sm:min-w-[360px] lg:min-w-[390px] max-w-[390px] flex-shrink-0 snap-start bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-[#00A8E8]/60 transition-colors flex flex-col justify-between group"
              >
                <div className="relative h-60 overflow-hidden bg-[#0F294A]">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.tagline}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#00142F]/85 backdrop-blur-sm text-[11px] font-semibold text-[#7DD3FC] tracking-wider tabular-coords">
                    {copy.moduleBadges[idx] || product.name}
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F294A] leading-snug">
                      {product.name} — {product.tagline}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {product.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#F4F7FA] text-[#0F294A] text-[11px] font-medium border border-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={pathFor(product.route)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A8E8] hover:text-[#2563EB] transition-colors min-w-fit whitespace-nowrap"
                    >
                      <span>{t.homeProducts.moreLink}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 2x2 Asymmetric Solutions Mosaic (#FFFFFF) */}
      <section id="solutions" className="bg-white py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-2">
              {copy.solutionsEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F294A] tracking-tight">
              {copy.solutionsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {copy.solutions.map((sol) => (
              <Link
                key={sol.title}
                to={pathFor(sol.route)}
                className={`${sol.span} relative h-64 sm:h-72 lg:h-80 rounded-lg overflow-hidden group block bg-[#0F294A]`}
              >
                <img
                  src={sol.image}
                  alt={sol.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00142F]/90 via-[#00142F]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-7 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{sol.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200/90 max-w-md">
                      {sol.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#7DD3FC] shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Project + Hairline-Divided Latest CMS News (#FFFFFF) */}
      <section id="projects" className="bg-white py-16 md:py-24 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left 7 cols: Featured 3D Case Study */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-3">
                {copy.featuredEyebrow}
              </p>
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA]">
                <div className="relative h-64 sm:h-80 overflow-hidden bg-[#0F294A]">
                  <img
                    src="/images/preview-webgis.jpg"
                    alt={copy.featuredTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-4 left-4">
                    <Link
                      to={pathFor('demo')}
                      onClick={() => trackGoal('open_3d_demo', { lang, source: 'home_featured' })}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Box className="w-3.5 h-3.5 shrink-0" />
                      <span>{copy.featuredDemoBtn}</span>
                    </Link>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F294A]">
                    {copy.featuredTitle}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {copy.featuredDesc}
                  </p>
                  <Link
                    to={pathFor('projects')}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A8E8] hover:text-[#2563EB]"
                  >
                    <span>{copy.featuredMoreBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Live CMS News Hairline List */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-3">
                  {copy.newsEyebrow}
                </p>
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h3 className="text-2xl font-bold text-[#0F294A]">{copy.newsTitle}</h3>
                  <Link
                    to={pathFor('news')}
                    className="text-xs font-semibold text-[#00A8E8] hover:text-[#2563EB] whitespace-nowrap"
                  >
                    {copy.newsAll} →
                  </Link>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {latestNews.map((article) => (
                    <Link
                      key={article.id}
                      to={pathFor('news')}
                      className="py-5 block group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-semibold text-[#64748B] tabular-coords">
                          {article.date}
                        </span>
                        <span className="text-[11px] font-semibold text-[#00A8E8]">
                          {article.tag}
                        </span>
                      </div>
                      <span className="font-heading text-base sm:text-lg font-bold text-[#0F294A] group-hover:text-[#00A8E8] transition-colors leading-snug block">
                        {article.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compact Data Sovereignty & Standards Strip (#0F294A) */}
      <section className="bg-[#0F294A] text-white py-10 md:py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#00A8E8] shrink-0" />
            <p className="font-heading text-base sm:text-lg md:text-xl font-bold tracking-tight">
              {copy.sovereigntyLine}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 tabular-coords">
            <span className="px-3 py-1 rounded bg-[#00142F]/70 border border-white/20 text-xs font-semibold text-[#7DD3FC]">
              OGC WMS / WFS / WMTS
            </span>
            <span className="px-3 py-1 rounded bg-[#00142F]/70 border border-white/20 text-xs font-semibold text-[#7DD3FC]">
              3D Tiles
            </span>
            <span className="px-3 py-1 rounded bg-[#00142F]/70 border border-white/20 text-xs font-semibold text-[#7DD3FC]">
              WGS84 / CGCS2000 / СК-42 / СК-95
            </span>
            <Link
              to={pathFor('resources')}
              className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white whitespace-nowrap transition-colors"
            >
              {PORTAL_EXTRAS[lang].footerLinks.resources} →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Asymmetric Inquiry Section (#F4F7FA) */}
      <section id="inquiry" className="bg-[#F4F7FA] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <LeadForm source="homepage_footer_form" />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-200 pt-8 lg:pt-4 lg:pl-12 space-y-7">
              <div>
                <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00A8E8]" />
                  <span>{copy.hqLabel}</span>
                </p>
                <p className="font-heading text-base font-bold text-[#0F294A] leading-snug">
                  {copy.hqValue}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5 mb-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-[#00A8E8]" />
                  <span>{copy.imLabel}</span>
                </p>
                <p className="font-heading text-base font-bold text-[#0F294A]">
                  {copy.imValue}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={CHANNELS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_telegram', { lang, source: 'inquiry_sidebar' })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#26A5E4] hover:bg-[#1e90c9] text-white text-xs font-semibold whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={CHANNELS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_whatsapp', { lang, source: 'inquiry_sidebar' })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F294A] hover:bg-[#1E3A5F] text-white text-xs font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5 mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#00A8E8]" />
                  <span>{copy.tzLabel}</span>
                </p>
                <p className="font-heading text-base font-bold text-[#0F294A] leading-snug">
                  {copy.tzValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Promo Video Modal (Lazy-loaded only on click) */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#00142F]/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={copy.modalTitle}
        >
          <div
            className="w-full max-w-4xl bg-[#0F294A] rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
              <span className="text-sm font-bold text-white truncate">{copy.modalTitle}</span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-[#061221] relative flex items-center justify-center">
              {settings.promoVideoUrl ? (
                settings.promoVideoUrl.includes('youtube.com') ||
                settings.promoVideoUrl.includes('youtu.be') ||
                settings.promoVideoUrl.includes('vimeo.com') ? (
                  <iframe
                    src={settings.promoVideoUrl}
                    title={copy.modalTitle}
                    className="w-full h-full"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={settings.promoVideoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                )
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-8">
                  <img
                    src="/images/demo-mine-lidar.jpg"
                    alt="ZCGIS Geospatial Reel"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                  />
                  <div className="relative max-w-lg space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#00A8E8]/20 border border-[#00A8E8] text-[#00A8E8] mx-auto flex items-center justify-center">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{copy.playChip}</h3>
                    <p className="text-sm text-slate-200 leading-relaxed">{copy.placeholderNote}</p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <Link
                        to="/admin"
                        onClick={() => setVideoModalOpen(false)}
                        className="px-5 py-2.5 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-semibold"
                      >
                        /admin → 配置视频链接
                      </Link>
                      <Link
                        to={pathFor('demo')}
                        onClick={() => setVideoModalOpen(false)}
                        className="px-5 py-2.5 rounded-lg border border-white/30 text-white hover:bg-white/10 text-xs font-semibold"
                      >
                        {t.hero.primaryCta}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

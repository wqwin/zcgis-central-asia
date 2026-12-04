import { useEffect, useState } from 'react';

export interface SiteSettings {
  heroBgVideoUrl: string;
  promoVideoUrl: string;
  tdk: {
    ru: { title: string; description: string; keywords: string };
    zh: { title: string; description: string; keywords: string };
    en: { title: string; description: string; keywords: string };
  };
}

const STORAGE_KEY = 'zcgis_site_settings_v3';
const CHANGE_EVENT = 'zcgis-settings-updated';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroBgVideoUrl: '/videos/zcgis-hero-1080p.mp4',
  promoVideoUrl: '/videos/zcgis-promo.mp4',
  tdk: {
    ru: {
      title: 'ZCGIS — Интегрированная геопространственная аналитика «Космос–Воздух–Земля»',
      description:
        'Группа компаний ZCGIS (основана в 1999 г., Сиань, тройная лицензия Class-A): корпоративные ГИС-платформы, БПЛА-аэрофотосъемка, LiDAR и GeoAI для Центральной Азии.',
      keywords: 'ZCGIS, ГИС, БПЛА аэрофотосъемка, LiDAR, 3D Tiles, СК-42, WGS84, точное земледелие, Центральная Азия',
    },
    zh: {
      title: 'ZCGIS 中策资讯 — “空天地”一体化地理空间智能分析平台（中亚业务）',
      description:
        '中策资讯科技集团（ZCGIS，1999年创立，西安总部，5000万注册资本，三甲资质）：面向中亚市场的企业级 GIS 空间底座、无人机航测 LiDAR 与 GeoAI 智能解译。',
      keywords: '中策资讯, ZCGIS, 地理信息系统, 无人机航测, LiDAR, 实景三维, 精准农业, 中亚GIS',
    },
    en: {
      title: 'ZCGIS — Integrated Space–Air–Ground Geospatial Intelligence for Central Asia',
      description:
        'ZCGIS Group (founded 1999, Xi’an HQ, Triple Class-A qualifications): Enterprise GIS, UAV photogrammetry, LiDAR, and GeoAI solutions for Central Asia.',
      keywords: 'ZCGIS, Enterprise GIS, UAV photogrammetry, LiDAR, 3D Tiles, SK-42, Precision Agriculture, Central Asia',
    },
  },
};

export function loadSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SITE_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return {
      heroBgVideoUrl: parsed.heroBgVideoUrl ?? DEFAULT_SITE_SETTINGS.heroBgVideoUrl,
      promoVideoUrl: parsed.promoVideoUrl ?? DEFAULT_SITE_SETTINGS.promoVideoUrl,
      tdk: {
        ru: { ...DEFAULT_SITE_SETTINGS.tdk.ru, ...(parsed.tdk?.ru || {}) },
        zh: { ...DEFAULT_SITE_SETTINGS.tdk.zh, ...(parsed.tdk?.zh || {}) },
        en: { ...DEFAULT_SITE_SETTINGS.tdk.en, ...(parsed.tdk?.en || {}) },
      },
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export function saveSiteSettings(settings: SiteSettings): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function useSiteSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(() => loadSiteSettings());

  useEffect(() => {
    const refresh = () => setSettings(loadSiteSettings());
    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return settings;
}

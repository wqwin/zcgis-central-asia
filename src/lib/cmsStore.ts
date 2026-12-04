import { useEffect, useState } from 'react';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

export type CollectionKey =
  | 'news'
  | 'careers'
  | 'resources'
  | 'solutions'
  | 'products'
  | 'projects'
  | 'partners';

export interface CmsEntry {
  id: string;
  slug: string;
  filePath: string;
  image: string;
  tag: string;
  date: string;
  category_ru: string;
  category_zh: string;
  category_en: string;
  title_ru: string;
  title_zh: string;
  title_en: string;
  summary_ru: string;
  summary_zh: string;
  summary_en: string;
  body_ru: string;
  body_zh: string;
  body_en: string;
  meta_list_ru: string[];
  meta_list_zh: string[];
  meta_list_en: string[];
}

export type CmsDatabase = Record<CollectionKey, CmsEntry[]>;

const STORAGE_KEY = 'zcgis_cms_db_v2';
const CHANGE_EVENT = 'zcgis-cms-updated';

function buildDefaultDatabase(): CmsDatabase {
  const ruEx = PORTAL_EXTRAS.ru;
  const zhEx = PORTAL_EXTRAS.zh;
  const enEx = PORTAL_EXTRAS.en;

  const ruTr = TRANSLATIONS.ru;
  const zhTr = TRANSLATIONS.zh;
  const enTr = TRANSLATIONS.en;

  const news: CmsEntry[] = ruEx.news.articles.map((a, idx) => {
    const zhA = zhEx.news.articles[idx] || a;
    const enA = enEx.news.articles[idx] || a;
    return {
      id: a.id,
      slug: a.id,
      filePath: `content/news/${a.id}.md`,
      image: a.image,
      tag: zhA.tag,
      date: zhA.date,
      category_ru: a.category,
      category_zh: zhA.category,
      category_en: enA.category,
      title_ru: a.title,
      title_zh: zhA.title,
      title_en: enA.title,
      summary_ru: a.excerpt,
      summary_zh: zhA.excerpt,
      summary_en: enA.excerpt,
      body_ru: a.body.join('\n\n'),
      body_zh: zhA.body.join('\n\n'),
      body_en: enA.body.join('\n\n'),
      meta_list_ru: [a.tag],
      meta_list_zh: [zhA.tag],
      meta_list_en: [enA.tag],
    };
  });

  const careers: CmsEntry[] = ruEx.careers.jobs.map((j, idx) => {
    const zhJ = zhEx.careers.jobs[idx] || j;
    const enJ = enEx.careers.jobs[idx] || j;
    return {
      id: j.id,
      slug: j.id,
      filePath: `content/careers/${j.id}.json`,
      image: '/images/hero-terrain.jpg',
      tag: zhJ.type,
      date: '2026-06-12',
      category_ru: j.location,
      category_zh: zhJ.location,
      category_en: enJ.location,
      title_ru: j.title,
      title_zh: zhJ.title,
      title_en: enJ.title,
      summary_ru: j.summary,
      summary_zh: zhJ.summary,
      summary_en: enJ.summary,
      body_ru: j.requirements.join('\n'),
      body_zh: zhJ.requirements.join('\n'),
      body_en: enJ.requirements.join('\n'),
      meta_list_ru: j.requirements,
      meta_list_zh: zhJ.requirements,
      meta_list_en: enJ.requirements,
    };
  });

  const resources: CmsEntry[] = ruEx.resources.items.map((r, idx) => {
    const zhR = zhEx.resources.items[idx] || r;
    const enR = enEx.resources.items[idx] || r;
    return {
      id: r.id,
      slug: r.id,
      filePath: `content/resources/${r.id}.json`,
      image: '/images/spacebase-dashboard.jpg',
      tag: `${zhR.format} · ${zhR.size}`,
      date: '2026-06-01',
      category_ru: r.category,
      category_zh: zhR.category,
      category_en: enR.category,
      title_ru: r.title,
      title_zh: zhR.title,
      title_en: enR.title,
      summary_ru: r.desc,
      summary_zh: zhR.desc,
      summary_en: enR.desc,
      body_ru: r.highlights.join('\n'),
      body_zh: zhR.highlights.join('\n'),
      body_en: enR.highlights.join('\n'),
      meta_list_ru: r.highlights,
      meta_list_zh: zhR.highlights,
      meta_list_en: enR.highlights,
    };
  });

  const products: CmsEntry[] = ruTr.homeProducts.items.map((p, idx) => {
    const zhP = zhTr.homeProducts.items[idx] || p;
    const enP = enTr.homeProducts.items[idx] || p;
    return {
      id: p.id,
      slug: p.id,
      filePath: `content/products/${p.id}.json`,
      image: p.image,
      tag: p.name,
      date: '2026-06-01',
      category_ru: p.tagline,
      category_zh: zhP.tagline,
      category_en: enP.tagline,
      title_ru: `${p.name} — ${p.tagline}`,
      title_zh: `${zhP.name} — ${zhP.tagline}`,
      title_en: `${enP.name} — ${enP.tagline}`,
      summary_ru: p.description,
      summary_zh: zhP.description,
      summary_en: enP.description,
      body_ru: p.tags.join('\n'),
      body_zh: zhP.tags.join('\n'),
      body_en: enP.tags.join('\n'),
      meta_list_ru: p.tags,
      meta_list_zh: zhP.tags,
      meta_list_en: enP.tags,
    };
  });

  const projects: CmsEntry[] = ruTr.projectsPage.items.map((p, idx) => {
    const zhP = zhTr.projectsPage.items[idx] || p;
    const enP = enTr.projectsPage.items[idx] || p;
    return {
      id: `proj-${idx + 1}`,
      slug: `project-${idx + 1}`,
      filePath: `content/projects/project-${idx + 1}.json`,
      image: p.image,
      tag: zhP.tag,
      date: '2026-05-15',
      category_ru: p.region,
      category_zh: zhP.region,
      category_en: enP.region,
      title_ru: p.title,
      title_zh: zhP.title,
      title_en: enP.title,
      summary_ru: p.summary,
      summary_zh: zhP.summary,
      summary_en: enP.summary,
      body_ru: p.metrics.join('\n'),
      body_zh: zhP.metrics.join('\n'),
      body_en: enP.metrics.join('\n'),
      meta_list_ru: p.metrics,
      meta_list_zh: zhP.metrics,
      meta_list_en: enP.metrics,
    };
  });

  const solutions: CmsEntry[] = [
    {
      id: 'sol-agrisense',
      slug: 'agrisense',
      filePath: 'content/solutions/agrisense.json',
      image: '/images/agrisense-hero.jpg',
      tag: 'ZCGIS AgriSense®',
      date: '2026-06-01',
      category_ru: 'Точное земледелие',
      category_zh: '数字农业与耕地保护',
      category_en: 'Precision Agriculture',
      title_ru: ruTr.agrisense.title,
      title_zh: zhTr.agrisense.title,
      title_en: enTr.agrisense.title,
      summary_ru: ruTr.agrisense.subtitle,
      summary_zh: zhTr.agrisense.subtitle,
      summary_en: enTr.agrisense.subtitle,
      body_ru: ruTr.agrisense.caseSubtitle,
      body_zh: zhTr.agrisense.caseSubtitle,
      body_en: enTr.agrisense.caseSubtitle,
      meta_list_ru: ruTr.agrisense.caseStats,
      meta_list_zh: zhTr.agrisense.caseStats,
      meta_list_en: enTr.agrisense.caseStats,
    },
  ];

  const partners: CmsEntry[] = ruEx.partners.tiers.map((tier, idx) => {
    const zhT = zhEx.partners.tiers[idx] || tier;
    const enT = enEx.partners.tiers[idx] || tier;
    return {
      id: `partner-tier-${idx + 1}`,
      slug: `partner-tier-${idx + 1}`,
      filePath: `content/partners/tier-${idx + 1}.json`,
      image: '/images/hero-terrain.jpg',
      tag: 'Central Asia Channel',
      date: '2026-06-01',
      category_ru: tier.target,
      category_zh: zhT.target,
      category_en: enT.target,
      title_ru: tier.name,
      title_zh: zhT.name,
      title_en: enT.name,
      summary_ru: tier.target,
      summary_zh: zhT.target,
      summary_en: enT.target,
      body_ru: tier.perks.join('\n'),
      body_zh: zhT.perks.join('\n'),
      body_en: enT.perks.join('\n'),
      meta_list_ru: tier.perks,
      meta_list_zh: zhT.perks,
      meta_list_en: enT.perks,
    };
  });

  return {
    news,
    careers,
    resources,
    solutions,
    products,
    projects,
    partners,
  };
}

export function loadCmsDatabase(): CmsDatabase {
  const defaults = buildDefaultDatabase();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
    return {
      news: parsed.news ?? defaults.news,
      careers: parsed.careers ?? defaults.careers,
      resources: parsed.resources ?? defaults.resources,
      solutions: parsed.solutions ?? defaults.solutions,
      products: parsed.products ?? defaults.products,
      projects: parsed.projects ?? defaults.projects,
      partners: parsed.partners ?? defaults.partners,
    };
  } catch {
    return defaults;
  }
}

export function saveCmsDatabase(db: CmsDatabase): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function resetCmsDatabase(): CmsDatabase {
  const fresh = buildDefaultDatabase();
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  }
  return fresh;
}

export function useCmsDatabase(): CmsDatabase {
  const [db, setDb] = useState<CmsDatabase>(() => loadCmsDatabase());

  useEffect(() => {
    const refresh = () => setDb(loadCmsDatabase());
    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return db;
}

export function pickLangField(entry: CmsEntry, lang: Lang) {
  const category =
    lang === 'ru' ? entry.category_ru : lang === 'zh' ? entry.category_zh : entry.category_en;
  const title =
    lang === 'ru' ? entry.title_ru : lang === 'zh' ? entry.title_zh : entry.title_en;
  const summary =
    lang === 'ru' ? entry.summary_ru : lang === 'zh' ? entry.summary_zh : entry.summary_en;
  const bodyRaw =
    lang === 'ru' ? entry.body_ru : lang === 'zh' ? entry.body_zh : entry.body_en;
  const paragraphs = bodyRaw
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { category, title, summary, paragraphs };
}

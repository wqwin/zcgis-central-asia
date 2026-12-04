import type { Lang } from '../i18n/translations';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://zcgis-ca.com').replace(/\/+$/, '');

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function applySeoMeta(lang: Lang, routeSubpath: string, title: string, description: string): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.title = title;

  let metaDesc = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.name = 'description';
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = description;

  const cleanSub = routeSubpath.replace(/^\/+|\/+$/g, '');
  const buildHref = (l: Lang) => (cleanSub ? `${SITE_URL}/${l}/${cleanSub}` : `${SITE_URL}/${l}/`);

  upsertLink('canonical', buildHref(lang));
  upsertLink('alternate', buildHref('ru'), 'ru');
  upsertLink('alternate', buildHref('zh'), 'zh');
  upsertLink('alternate', buildHref('en'), 'en');
  upsertLink('alternate', buildHref('ru'), 'x-default');
}

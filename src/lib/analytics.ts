declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
    __ZCGIS_YM_EVENTS__?: Array<{ type: string; payload: unknown; ts: number }>;
  }
}

const rawId = import.meta.env.VITE_YANDEX_METRICA_ID;
const METRICA_ID = rawId && /^\d+$/.test(String(rawId)) ? Number(rawId) : 0;

let initialized = false;

function recordLocalEvent(type: string, payload: unknown) {
  if (typeof window === 'undefined') return;
  window.__ZCGIS_YM_EVENTS__ = window.__ZCGIS_YM_EVENTS__ || [];
  window.__ZCGIS_YM_EVENTS__.push({ type, payload, ts: Date.now() });
}

/**
 * Initializes Yandex Metrica SPA tracking when a valid production counter ID is configured.
 * Avoids injecting remote scripts on localhost/placeholder IDs so local QA & offline previews stay error-free.
 */
export function initYandexMetrica(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const isLocalhost =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  if (!METRICA_ID || isLocalhost) {
    recordLocalEvent('init_sandbox', { counterId: METRICA_ID || 'unconfigured', isLocalhost });
    return;
  }

  // Standard Yandex Metrica async stub
  (function (m: Window, e: Document, t: string, r: string, i: string) {
    const fn = function (...args: unknown[]) {
      ((fn as unknown as { a?: unknown[][] }).a = (fn as unknown as { a?: unknown[][] }).a || []).push(args);
    };
    (fn as unknown as { l?: number }).l = Date.now();
    m.ym = m.ym || fn;
    const k = e.createElement(t) as HTMLScriptElement;
    const a = e.getElementsByTagName(t)[0];
    k.async = true;
    k.src = r;
    a?.parentNode?.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym?.(METRICA_ID, 'init', {
    defer: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
}

export function trackPageView(url: string, title?: string): void {
  recordLocalEvent('hit', { url, title });
  if (METRICA_ID && typeof window !== 'undefined' && typeof window.ym === 'function') {
    window.ym(METRICA_ID, 'hit', url, { title });
  }
}

export type ConversionGoal =
  | 'click_telegram'
  | 'click_whatsapp'
  | 'open_quote_modal'
  | 'submit_lead_form'
  | 'open_3d_demo'
  | 'load_mobile_3d_demo'
  | 'download_spec_pdf'
  | 'switch_language';

export function trackGoal(goal: ConversionGoal, params?: Record<string, string | number>): void {
  recordLocalEvent('reachGoal', { goal, params });
  if (METRICA_ID && typeof window !== 'undefined' && typeof window.ym === 'function') {
    window.ym(METRICA_ID, 'reachGoal', goal, params);
  }
}

export const CHANNELS = {
  telegram: import.meta.env.VITE_TELEGRAM_URL || 'https://t.me/zcgis_official',
  whatsapp: import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/862988880000',
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe2, MapPin, Send, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { BrandLogo } from './Navbar';
import { CHANNELS, trackGoal } from '../lib/analytics';

export const Footer: React.FC = () => {
  const { lang, t, pathFor } = useLang();
  const extras = PORTAL_EXTRAS[lang].footerLinks;

  return (
    <footer className="bg-[#0F294A] text-slate-300 border-t border-white/10 pb-24 md:pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Xi'an HQ */}
          <div className="lg:col-span-1">
            <BrandLogo dark />
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">{t.footer.brandDesc}</p>
            <div className="mt-4 flex items-start gap-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
              <span>{t.footer.hqAddress}</span>
            </div>
          </div>

          {/* Navigation + P0/P1 Portal Pages */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to={pathFor('solutions/agrisense')} className="hover:text-[#00A8E8] transition-colors">
                  {t.nav.solutions} — ZCGIS AgriSense®
                </Link>
              </li>
              <li>
                <Link to={pathFor('products/spacebase')} className="hover:text-[#00A8E8] transition-colors">
                  {t.nav.products} — ZCGIS SpaceBase®
                </Link>
              </li>
              <li>
                <Link to={pathFor('demo')} className="hover:text-[#00A8E8] transition-colors">
                  {t.nav.demo}
                </Link>
              </li>
              <li>
                <Link to={pathFor('partners')} className="hover:text-[#00A8E8] transition-colors">
                  {extras.partners}
                </Link>
              </li>
              <li>
                <Link to={pathFor('resources')} className="hover:text-[#00A8E8] transition-colors">
                  {extras.resources}
                </Link>
              </li>
              <li>
                <Link to={pathFor('news')} className="hover:text-[#00A8E8] transition-colors">
                  {extras.news}
                </Link>
              </li>
              <li>
                <Link to={pathFor('careers')} className="hover:text-[#00A8E8] transition-colors">
                  {extras.careers}
                </Link>
              </li>
            </ul>
          </div>

          {/* Technical Standards & Regional Coverage */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {extras.coverageTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {extras.countries.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 border border-white/15 text-xs text-white"
                >
                  <Globe2 className="w-3 h-3 text-[#00A8E8]" />
                  {country}
                </span>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-xs text-slate-300">
              <li>WGS84 / CGCS2000 / СК-42 / СК-95</li>
              <li>OGC (WMS, WFS, WMTS, WCS, 3D Tiles)</li>
              <li>
                <a href="/sitemap-index.xml" className="text-[#00A8E8] hover:underline">
                  sitemap-index.xml
                </a>
                {' · '}
                <Link to="/admin" className="text-slate-400 hover:text-[#00A8E8]">
                  CMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Channels + UTC+5 SLA */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.footer.contactsTitle}
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={CHANNELS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal('click_telegram', { lang, source: 'footer' })}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#26A5E4]/15 hover:bg-[#26A5E4] text-white border border-[#26A5E4]/40 text-sm font-semibold transition-colors min-w-fit whitespace-nowrap"
              >
                <Send className="w-4 h-4 shrink-0" />
                Telegram: @zcgis_official
              </a>
              <a
                href={CHANNELS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal('click_whatsapp', { lang, source: 'footer' })}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold transition-colors min-w-fit whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                WhatsApp: +86 29 8888 0000
              </a>
            </div>
            <div className="mt-4 flex items-start gap-2 text-xs text-[#7DD3FC] leading-relaxed">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{extras.timezoneNote}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.privacy}</span>
        </div>
      </div>
    </footer>
  );
};

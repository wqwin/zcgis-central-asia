import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { SUPPORTED_LANGS, TRANSLATIONS } from '../i18n/translations';
import { PORTAL_EXTRAS, type MegaMenuItem } from '../i18n/portalContent';

export const BrandLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span className="inline-flex items-center gap-2.5 min-w-fit whitespace-nowrap">
    <svg className="w-8 h-8 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={dark ? '#173A66' : '#0F294A'} />
      <circle cx="32" cy="32" r="19" stroke="#00A8E8" strokeWidth="3.2" />
      <ellipse cx="32" cy="32" rx="9" ry="19" stroke="#00A8E8" strokeWidth="2.4" />
      <path d="M13 32H51M17 22H47M17 42H47" stroke="#00A8E8" strokeWidth="2" strokeOpacity="0.85" />
      <circle cx="43" cy="21" r="3.5" fill="#FFFFFF" />
    </svg>
    <span
      className={`font-heading font-extrabold text-xl tracking-tight ${
        dark ? 'text-white' : 'text-[#0F294A]'
      }`}
    >
      ZCGIS
    </span>
  </span>
);

export const Navbar: React.FC = () => {
  const { lang, t, switchLang, pathFor, openQuoteModal } = useLang();
  const extras = PORTAL_EXTRAS[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'solutions' | 'products' | 'about' | null>(null);

  const navItems: Array<{
    key: string;
    label: string;
    to: string;
    match: (p: string) => boolean;
    dropdown?: 'solutions' | 'products' | 'about';
    items?: MegaMenuItem[];
  }> = [
    {
      key: 'home',
      label: t.nav.home,
      to: pathFor(''),
      match: (p) => p === `/${lang}` || p === `/${lang}/`,
    },
    {
      key: 'solutions',
      label: t.nav.solutions,
      to: pathFor('solutions/agrisense'),
      match: (p) => p.includes('/solutions') || p.includes('/resources'),
      dropdown: 'solutions',
      items: extras.megaMenu.solutions,
    },
    {
      key: 'products',
      label: t.nav.products,
      to: pathFor('products/spacebase'),
      match: (p) => p.includes('/products'),
      dropdown: 'products',
      items: extras.megaMenu.products,
    },
    {
      key: 'demo',
      label: t.nav.demo,
      to: pathFor('demo'),
      match: (p) => p.includes('/demo'),
    },
    {
      key: 'projects',
      label: t.nav.projects,
      to: pathFor('projects'),
      match: (p) => p.includes('/projects'),
    },
    {
      key: 'about',
      label: t.nav.about,
      to: pathFor('about'),
      match: (p) =>
        p.includes('/about') ||
        p.includes('/partners') ||
        p.includes('/news') ||
        p.includes('/careers'),
      dropdown: 'about',
      items: extras.megaMenu.about,
    },
  ];

  return (
    <header
      className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/90"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to={pathFor('')} className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo />
        </Link>

        {/* Desktop Nav with Mega Menu Dropdowns */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = item.match(location.pathname);
            if (item.dropdown && item.items) {
              const isOpen = openDropdown === item.dropdown;
              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.dropdown!)}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpenDropdown(null)}
                    className={`inline-flex items-center gap-1 min-w-fit whitespace-nowrap px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? 'text-[#0F294A] font-semibold bg-[#F4F7FA] border-b-2 border-[#00A8E8]'
                        : 'text-[#1E293B] hover:text-[#00A8E8] hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180 text-[#00A8E8]' : 'text-slate-400'}`}
                    />
                  </Link>

                  {isOpen && (
                    <div
                      className={`absolute ${
                        item.dropdown === 'about' ? 'right-0' : 'left-0'
                      } top-full pt-2 w-[440px] z-50`}
                    >
                      <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-3 grid grid-cols-1 gap-1">
                        {item.items.map((sub) => (
                          <Link
                            key={sub.title}
                            to={pathFor(sub.to)}
                            onClick={() => setOpenDropdown(null)}
                            className="p-3 rounded-lg hover:bg-[#F4F7FA] transition-colors flex items-start justify-between gap-3 group"
                          >
                            <div>
                              <div className="text-sm font-bold text-[#0F294A] group-hover:text-[#00A8E8]">
                                {sub.title}
                              </div>
                              <div className="text-xs text-[#64748B] mt-0.5">{sub.desc}</div>
                            </div>
                            {sub.badge && (
                              <span className="px-2 py-0.5 rounded bg-[#00A8E8]/15 text-[#0F294A] text-[11px] font-semibold whitespace-nowrap shrink-0">
                                {sub.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.key}
                to={item.to}
                onMouseEnter={() => setOpenDropdown(null)}
                className={`min-w-fit whitespace-nowrap px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#0F294A] font-semibold bg-[#F4F7FA] border-b-2 border-[#00A8E8]'
                    : 'text-[#1E293B] hover:text-[#00A8E8] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="inline-flex items-center rounded-md border border-slate-200 bg-[#F4F7FA] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            {SUPPORTED_LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  switchLang(code);
                  setMobileOpen(false);
                }}
                className={`min-w-fit whitespace-nowrap px-2.5 py-1 rounded transition-colors ${
                  lang === code
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F294A]'
                }`}
              >
                {TRANSLATIONS[code].langLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal('header_cta')}
            className="hidden md:inline-flex items-center justify-center min-w-fit whitespace-nowrap px-5 py-2.5 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {t.nav.ctaQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center p-2 rounded-md text-[#0F294A] hover:bg-slate-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium ${
                    active
                      ? 'bg-[#0F294A] text-white font-semibold'
                      : 'text-[#1E293B] hover:bg-[#F4F7FA]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="my-2 border-t border-slate-100 pt-2 grid grid-cols-2 gap-1.5">
              <Link
                to={pathFor('partners')}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#F4F7FA] text-xs font-semibold text-[#0F294A]"
              >
                {extras.footerLinks.partners}
              </Link>
              <Link
                to={pathFor('resources')}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#F4F7FA] text-xs font-semibold text-[#0F294A]"
              >
                {extras.footerLinks.resources}
              </Link>
              <Link
                to={pathFor('news')}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#F4F7FA] text-xs font-semibold text-[#0F294A]"
              >
                {extras.footerLinks.news}
              </Link>
              <Link
                to={pathFor('careers')}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#F4F7FA] text-xs font-semibold text-[#0F294A]"
              >
                {extras.footerLinks.careers}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuoteModal('mobile_menu_cta');
              }}
              className="mt-2 w-full py-3 px-6 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm font-semibold"
            >
              {t.nav.ctaQuote}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

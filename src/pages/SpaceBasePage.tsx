import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BrainCircuit,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  FileSpreadsheet,
  Map,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { applySeoMeta } from '../lib/seo';
import { trackGoal } from '../lib/analytics';
import { LeadForm } from '../components/LeadForm';

export const SpaceBasePage: React.FC = () => {
  const { lang, t, pathFor, openQuoteModal } = useLang();
  const [openAccordion, setOpenAccordion] = useState<number[]>([0, 1]);

  useEffect(() => {
    applySeoMeta(lang, 'products/spacebase', t.meta.spacebaseTitle, t.meta.spacebaseDesc);
  }, [lang, t]);

  const toggleAccordion = (idx: number) => {
    setOpenAccordion((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleDownloadSpec = () => {
    trackGoal('download_spec_pdf', { lang, product: 'spacebase' });
    const content = [
      `ZCGIS SpaceBase® — Technical Specification Sheet (${lang.toUpperCase()})`,
      '====================================================================',
      `Brand: ZCGIS (Founded 1999, Triple Class-A Qualifications, Xi'an HQ)`,
      `Architecture: ${t.spacebase.badge}`,
      '',
      ...t.spacebase.specs.map((s) => `- ${s.param}: ${s.value} [${s.badge}]`),
      '',
      'Core Modules:',
      ...t.spacebase.modules.map((m) => `* ${m.title}: ${m.desc}`),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZCGIS-SpaceBase-Specification-${lang}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const moduleIcons = [Map, FileSpreadsheet, Building2, BrainCircuit];

  return (
    <div className="flex flex-col">
      {/* Breadcrumb */}
      <div className="bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-[#64748B] flex items-center gap-2">
          <Link to={pathFor('')} className="hover:text-[#0F294A]">
            {t.spacebase.breadcrumb[0]}
          </Link>
          <span>/</span>
          <span>{t.spacebase.breadcrumb[1]}</span>
          <span>/</span>
          <span className="font-semibold text-[#0F294A]">{t.spacebase.breadcrumb[2]}</span>
        </div>
      </div>

      {/* 1. Product Split Hero (Image above text on mobile; Split 55/45 on Desktop) */}
      <section className="bg-white py-10 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left (Top on Mobile): Enterprise GIS Dashboard Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-2 sm:p-3 shadow-lg">
                <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                  <div className="px-3 py-2 bg-[#F4F7FA] border-b border-slate-200 flex items-center justify-between text-[11px] text-[#64748B]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="font-mono truncate">spacebase.zcgis.internal / portal / sdi</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00A8E8]" />
                  </div>
                  <img
                    src="/images/spacebase-dashboard.jpg"
                    alt="ZCGIS SpaceBase Enterprise GIS Dashboard"
                    className="w-full aspect-[16/10] object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            </div>

            {/* Right (Bottom on Mobile): Product Details & CTAs */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8E8]/12 text-[#0F294A] text-xs font-bold border border-[#00A8E8]/30">
                <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
                <span>{t.spacebase.badge}</span>
              </div>

              <h1 className="mt-4 text-[26px] sm:text-4xl font-extrabold text-[#0F294A] tracking-tight">
                {t.spacebase.title}
              </h1>

              <p className="mt-3.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                {t.spacebase.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {t.spacebase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F4F7FA] border border-slate-200 text-xs font-semibold text-[#0F294A]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8] shrink-0" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleDownloadSpec}
                  className="w-full sm:w-auto btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm shadow-sm"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t.spacebase.ctaPdf}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openQuoteModal('spacebase_demo')}
                  className="w-full sm:w-auto btn-cyrillic border border-[#0F294A] text-[#0F294A] hover:bg-[#0F294A] hover:text-white text-sm"
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  <span>{t.spacebase.ctaDemo}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Technical Compatibility Specification Table (Zebra Table on Desktop >=768px; Collapsible Accordion Cards on Mobile <768px) */}
      <section className="bg-[#F4F7FA] py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
              {t.spacebase.specTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B]">{t.spacebase.specSubtitle}</p>
          </div>

          {/* Desktop Zebra-Striped Enterprise Table (>=768px) */}
          <div className="hidden md:block mt-8 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0F294A] text-white text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold w-1/3">{t.spacebase.specColParam}</th>
                  <th className="py-4 px-6 font-bold">{t.spacebase.specColValue}</th>
                  <th className="py-4 px-6 font-bold text-right w-48">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {t.spacebase.specs.map((row, idx) => (
                  <tr
                    key={row.param}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F7FA]/70'}
                  >
                    <td className="py-4 px-6 font-bold text-[#0F294A]">{row.param}</td>
                    <td className="py-4 px-6 text-[#1E293B] font-medium">{row.value}</td>
                    <td className="py-4 px-6 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00A8E8]/12 text-[#0F294A] text-xs font-semibold whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8]" />
                        {row.badge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Collapsible Accordion Cards (<768px, Zero Horizontal Overflow) */}
          <div className="md:hidden mt-6 space-y-3">
            {t.spacebase.specs.map((row, idx) => {
              const isOpen = openAccordion.includes(idx);
              return (
                <div
                  key={row.param}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-4 py-3.5 flex items-center justify-between text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-sm text-[#0F294A]">{row.param}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#00A8E8] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-2">
                      <p className="text-sm text-[#1E293B] leading-relaxed">{row.value}</p>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00A8E8]/12 text-[#0F294A] text-xs font-semibold">
                        <CheckCircle2 className="w-3 h-3 text-[#00A8E8]" />
                        {row.badge}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 4-Card Core Sub-modules Grid (#FFFFFF) */}
      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
              {t.spacebase.modulesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B]">{t.spacebase.modulesSubtitle}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.spacebase.modules.map((mod, idx) => {
              const Icon = moduleIcons[idx] || Map;
              return (
                <div
                  key={mod.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 hover:border-[#00A8E8]/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#0F294A] text-[#00A8E8] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F294A]">{mod.title}</h3>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Lead Form Band */}
      <section className="bg-[#F4F7FA] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm source="spacebase_page_form" presetTopic="ZCGIS SpaceBase® SDI" />
        </div>
      </section>
    </div>
  );
};

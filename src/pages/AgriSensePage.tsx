import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Box,
  Cpu,
  Satellite,
  ShieldCheck,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { applySeoMeta } from '../lib/seo';
import { LeadForm } from '../components/LeadForm';

export const AgriSensePage: React.FC = () => {
  const { lang, t, pathFor, openQuoteModal } = useLang();

  useEffect(() => {
    applySeoMeta(lang, 'solutions/agrisense', t.meta.agrisenseTitle, t.meta.agrisenseDesc);
  }, [lang, t]);

  const stageIcons = [Satellite, Cpu, BarChart3];

  return (
    <div className="flex flex-col">
      {/* Breadcrumb */}
      <div className="bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-[#64748B] flex items-center gap-2">
          <Link to={pathFor('')} className="hover:text-[#0F294A]">
            {t.agrisense.breadcrumb[0]}
          </Link>
          <span>/</span>
          <span>{t.agrisense.breadcrumb[1]}</span>
          <span>/</span>
          <span className="font-semibold text-[#0F294A] truncate">{t.agrisense.breadcrumb[2]}</span>
        </div>
      </div>

      {/* 1. Solution Hero Banner (Wide Panoramic Farmland + Dark Navy Overlay) */}
      <section className="relative bg-[#0F294A] text-white overflow-hidden">
        <img
          src="/images/agrisense-hero.jpg"
          alt="ZCGIS AgriSense Farmland Remote Sensing"
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F294A] via-[#0F294A]/85 to-[#0F294A]/55" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#00A8E8]/40 text-[#7DD3FC] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              <span>{t.agrisense.badge}</span>
            </div>

            <h1 className="mt-5 text-[26px] leading-[1.25] sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
              {t.agrisense.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {t.agrisense.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => openQuoteModal('agrisense_hero')}
                className="w-full sm:w-auto btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white shadow-lg"
              >
                <span>{t.agrisense.ctaQuote}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <Link
                to={pathFor('demo')}
                className="w-full sm:w-auto btn-cyrillic border border-white/35 bg-white/5 hover:bg-white/15 text-white"
              >
                <Box className="w-4 h-4 text-[#00A8E8] shrink-0" />
                <span>{t.agrisense.ctaDemo}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. End-to-End Closed-Loop Architecture Diagram (Horizontal on Desktop -> Vertical Step Flow on Mobile) */}
      <section className="bg-white py-14 md:py-24 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
              {t.agrisense.archTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B]">{t.agrisense.archSubtitle}</p>
          </div>

          <div className="mt-10 flex flex-col lg:flex-row items-stretch gap-4">
            {t.agrisense.stages.map((stage, idx) => {
              const Icon = stageIcons[idx] || Satellite;
              return (
                <React.Fragment key={stage.step}>
                  <div className="flex-1 rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-md bg-[#0F294A] text-white text-xs font-bold">
                          {stage.step}
                        </span>
                        <div className="w-10 h-10 rounded-lg bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-[#0F294A]">{stage.title}</h3>
                      <div className="text-xs font-semibold text-[#00A8E8] mt-1">
                        {stage.product}
                      </div>
                      <p className="mt-3 text-sm text-[#64748B] leading-relaxed">{stage.desc}</p>
                    </div>
                  </div>

                  {idx < t.agrisense.stages.length - 1 && (
                    <div className="flex items-center justify-center py-1 lg:py-0 lg:px-1 shrink-0">
                      <div className="w-9 h-9 rounded-full bg-[#00A8E8]/15 border border-[#00A8E8]/40 text-[#00A8E8] shadow-[0_0_12px_rgba(0,168,232,0.3)] flex items-center justify-center">
                        <ArrowRight className="hidden lg:block w-5 h-5" />
                        <ArrowDown className="lg:hidden w-5 h-5" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 3-Column Quantified ROI Metrics (#F4F7FA, 1-column stack on Mobile) */}
      <section className="bg-[#F4F7FA] py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F294A]">
            {t.agrisense.roiTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.agrisense.roi.map((metric) => (
              <div
                key={metric.value}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-2"
              >
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#00A8E8] shrink-0 min-w-[96px]">
                  {metric.value}
                </div>
                <div className="text-sm sm:text-base font-semibold text-[#0F294A] leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Related Case Study Card (#FFFFFF) */}
      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#0F294A]">
              <img
                src="/images/agrisense-case.jpg"
                alt={t.agrisense.caseTitle}
                className="w-full h-full min-h-[240px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <span className="inline-flex w-fit px-3 py-1 rounded bg-[#0F294A] text-white text-xs font-semibold">
                {t.agrisense.caseEyebrow}
              </span>
              <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-[#0F294A]">
                {t.agrisense.caseTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
                {t.agrisense.caseSubtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {t.agrisense.caseStats.map((stat) => (
                  <span
                    key={stat}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 text-xs font-semibold text-[#0F294A]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00A8E8]" />
                    {stat}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => openQuoteModal('agrisense_case_study')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#00A8E8] hover:text-[#2563EB]"
                >
                  <span>{t.agrisense.caseCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Lead Form */}
      <section className="bg-[#F4F7FA] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm source="agrisense_page_form" presetTopic="ZCGIS AgriSense®" />
        </div>
      </section>
    </div>
  );
};

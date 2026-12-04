import React, { useEffect } from 'react';
import { Award, Compass } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { applySeoMeta } from '../lib/seo';
import { LeadForm } from '../components/LeadForm';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLang();

  useEffect(() => {
    applySeoMeta(lang, 'about', t.meta.aboutTitle, t.aboutPage.subtitle);
  }, [lang, t]);

  return (
    <div className="flex flex-col">
      <section className="bg-[#0F294A] text-white py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#00A8E8]">
            {t.aboutPage.eyebrow}
          </div>
          <h1 className="mt-3 text-[26px] sm:text-4xl font-extrabold max-w-3xl">
            {t.aboutPage.title}
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-3xl leading-relaxed">
            {t.aboutPage.subtitle}
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.aboutPage.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl bg-white/5 border border-white/15 p-5"
              >
                <div className="text-xs text-slate-400">{fact.label}</div>
                <div className="mt-1.5 font-heading font-extrabold text-lg sm:text-xl text-white">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
            {t.aboutPage.qualificationsTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.aboutPage.qualifications.map((q) => (
              <div
                key={q.title}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0F294A] text-[#00A8E8] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F294A]">{q.title}</h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#0F294A] text-white rounded-xl p-8">
            <Compass className="w-8 h-8 text-[#00A8E8]" />
            <h2 className="mt-4 text-2xl font-extrabold">{t.aboutPage.silkRoadTitle}</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.aboutPage.silkRoadDesc}
            </p>
            <div className="mt-6 pt-4 border-t border-white/15 text-xs text-[#7DD3FC] tabular-coords">
              XI&apos;AN HQ · 34.3416° N, 108.9398° E · UTC+8
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm source="about_page_form" />
          </div>
        </div>
      </section>
    </div>
  );
};

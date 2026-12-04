import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { applySeoMeta } from '../lib/seo';
import { LeadForm } from '../components/LeadForm';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';

export const ProjectsPage: React.FC = () => {
  const { lang, t, openQuoteModal } = useLang();
  const db = useCmsDatabase();

  useEffect(() => {
    applySeoMeta(lang, 'projects', t.meta.projectsTitle, t.projectsPage.subtitle);
  }, [lang, t]);

  const items = db.projects.map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      region: loc.category,
      tag: entry.tag,
      title: loc.title,
      summary: loc.summary,
      metrics: loc.paragraphs,
      image: entry.image,
    };
  });

  return (
    <div className="flex flex-col">
      <section className="bg-[#0F294A] text-white py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#00A8E8]">
            {t.projectsPage.eyebrow}
          </div>
          <h1 className="mt-3 text-[26px] sm:text-4xl font-extrabold">{t.projectsPage.title}</h1>
          <p className="mt-3 text-base text-slate-300 max-w-2xl">{t.projectsPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {items.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 bg-[#0F294A]">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full min-h-[220px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded bg-[#0F294A] text-white font-semibold">
                      {proj.tag}
                    </span>
                    <span className="text-[#64748B] font-medium">{proj.region}</span>
                  </div>
                  <h2 className="mt-3 text-xl sm:text-2xl font-bold text-[#0F294A]">{proj.title}</h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {proj.metrics.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F7FA] border border-slate-200 text-xs font-semibold text-[#0F294A]"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00A8E8]" />
                        {m}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(proj.title)}
                    className="text-sm font-semibold text-[#00A8E8] hover:text-[#2563EB]"
                  >
                    {t.nav.ctaQuote} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 md:py-20 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm source="projects_page_form" />
        </div>
      </section>
    </div>
  );
};

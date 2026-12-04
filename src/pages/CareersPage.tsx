import React, { useEffect } from 'react';
import { Briefcase, CheckCircle2, MapPin, Send } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { applySeoMeta } from '../lib/seo';
import { CHANNELS, trackGoal } from '../lib/analytics';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';

export const CareersPage: React.FC = () => {
  const { lang, openQuoteModal } = useLang();
  const data = PORTAL_EXTRAS[lang].careers;
  const db = useCmsDatabase();

  useEffect(() => {
    applySeoMeta(lang, 'careers', data.metaTitle, data.metaDesc);
  }, [lang, data]);

  const jobs = db.careers.map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      location: loc.category,
      type: entry.tag,
      title: loc.title,
      summary: loc.summary,
      requirements: loc.paragraphs,
    };
  });

  return (
    <div className="flex flex-col">
      <section className="bg-[#0F294A] text-white py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#00A8E8]">
            {data.eyebrow}
          </div>
          <h1 className="mt-3 text-[26px] sm:text-4xl font-extrabold max-w-3xl">{data.title}</h1>
          <p className="mt-4 text-base text-slate-300 max-w-3xl leading-relaxed">{data.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 md:py-20 flex-1">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#0F294A] text-white font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#00A8E8]" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#F4F7FA] border border-slate-200 text-[#0F294A] font-semibold">
                      <Briefcase className="w-3.5 h-3.5 text-[#00A8E8]" />
                      {job.type}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-xl font-bold text-[#0F294A]">{job.title}</h2>
                  <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#1E293B]">
                    {job.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(`Career Application: ${job.title}`)}
                    className="btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm"
                  >
                    {data.applyBtn}
                  </button>
                  <a
                    href={CHANNELS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_telegram', { lang, source: `career_${job.id}` })}
                    className="btn-cyrillic border border-[#0F294A] text-[#0F294A] hover:bg-[#0F294A] hover:text-white text-sm"
                  >
                    <Send className="w-4 h-4 text-[#26A5E4]" />
                    <span>{data.applyTelegram}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

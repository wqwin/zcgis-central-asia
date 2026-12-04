import React, { useEffect } from 'react';
import { CheckCircle2, Download, FileText } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { applySeoMeta } from '../lib/seo';
import { trackGoal } from '../lib/analytics';
import { LeadForm } from '../components/LeadForm';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';

export const ResourcesPage: React.FC = () => {
  const { lang } = useLang();
  const data = PORTAL_EXTRAS[lang].resources;
  const db = useCmsDatabase();

  useEffect(() => {
    applySeoMeta(lang, 'resources', data.metaTitle, data.metaDesc);
  }, [lang, data]);

  const items = db.resources.map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      category: loc.category,
      meta: entry.tag,
      title: loc.title,
      desc: loc.summary,
      highlights: loc.paragraphs,
    };
  });

  const handleDownload = (item: (typeof items)[number]) => {
    trackGoal('download_spec_pdf', { lang, product: item.id });
    const text = [
      `ZCGIS — ${item.title}`,
      '====================================================================',
      `Category: ${item.category} | ${item.meta} | Lang: ${lang.toUpperCase()}`,
      `Company: ZCGIS Technology Group (Est. 1999, 50M RMB, Triple Class-A, Xi'an HQ)`,
      '',
      item.desc,
      '',
      'Key Highlights:',
      ...item.highlights.map((h) => `- ${h}`),
      '',
      'Contact: Telegram @zcgis_official | https://t.me/zcgis_official',
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}-${lang}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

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

      <section className="bg-[#F4F7FA] py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#0F294A] text-white font-semibold">
                    {item.category}
                  </span>
                  <span className="text-[#64748B] font-mono">{item.meta}</span>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#00A8E8]/12 text-[#00A8E8] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#0F294A] leading-snug">{item.title}</h2>
                </div>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F7FA] border border-slate-200 text-xs font-semibold text-[#0F294A]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8]" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleDownload(item)}
                  className="w-full sm:w-auto btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{data.downloadBtn}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm source="resources_page_form" />
        </div>
      </section>
    </div>
  );
};

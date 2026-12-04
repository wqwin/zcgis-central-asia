import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { applySeoMeta } from '../lib/seo';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';

export const NewsPage: React.FC = () => {
  const { lang, openQuoteModal } = useLang();
  const data = PORTAL_EXTRAS[lang].news;
  const db = useCmsDatabase();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    applySeoMeta(lang, 'news', data.metaTitle, data.metaDesc);
    setActiveCategory('ALL');
    setSelectedId(null);
  }, [lang, data]);

  const articles = db.news.map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      date: entry.date,
      category: loc.category,
      tag: entry.tag,
      image: entry.image,
      title: loc.title,
      excerpt: loc.summary,
      body: loc.paragraphs.length ? loc.paragraphs : [loc.summary],
    };
  });

  const categories = Array.from(new Set(articles.map((a) => a.category)));
  const filtered =
    activeCategory === 'ALL' ? articles : articles.filter((a) => a.category === activeCategory);
  const activeArticle = articles.find((a) => a.id === selectedId) || null;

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

      <section className="bg-[#F4F7FA] py-12 md:py-20 flex-1">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeCategory === 'ALL'
                  ? 'bg-[#0F294A] text-white'
                  : 'bg-white border border-slate-200 text-[#1E293B] hover:border-[#00A8E8]'
              }`}
            >
              {data.allLabel}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#0F294A] text-white'
                    : 'bg-white border border-slate-200 text-[#1E293B] hover:border-[#00A8E8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:border-[#00A8E8]/50 transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#0F294A] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded bg-[#00A8E8]/15 text-[#0F294A] font-semibold">
                      {article.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B] tabular-coords">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[#0F294A] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedId(article.id)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A8E8] hover:text-[#2563EB] w-fit"
                  >
                    <span>{data.readArticle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0F294A]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0F294A] text-white px-6 py-4 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#7DD3FC]">
                {activeArticle.tag} · {activeArticle.date}
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1 rounded text-slate-300 hover:text-white"
                aria-label={data.closeArticle}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full max-h-72 object-cover"
            />
            <div className="p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F294A]">{activeArticle.title}</h2>
              {activeArticle.body.map((para, i) => (
                <p key={i} className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const topic = activeArticle.title;
                    setSelectedId(null);
                    openQuoteModal(topic);
                  }}
                  className="btn-cyrillic bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm"
                >
                  {lang === 'ru'
                    ? 'Обсудить проект с инженером'
                    : lang === 'zh'
                      ? '与工程师交流此方案'
                      : 'Discuss with an Engineer'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="btn-cyrillic border border-slate-300 text-[#1E293B] hover:bg-slate-50 text-sm"
                >
                  {data.closeArticle}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

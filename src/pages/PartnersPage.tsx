import React, { useEffect } from 'react';
import { Award, CheckCircle2, Handshake, ShieldCheck, Users } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PORTAL_EXTRAS } from '../i18n/portalContent';
import { applySeoMeta } from '../lib/seo';
import { LeadForm } from '../components/LeadForm';
import { pickLangField, useCmsDatabase } from '../lib/cmsStore';

export const PartnersPage: React.FC = () => {
  const { lang } = useLang();
  const data = PORTAL_EXTRAS[lang].partners;
  const db = useCmsDatabase();

  const tiers = db.partners.map((entry) => {
    const loc = pickLangField(entry, lang);
    return {
      id: entry.id,
      name: loc.title,
      target: loc.category,
      perks: loc.paragraphs,
    };
  });

  useEffect(() => {
    applySeoMeta(lang, 'partners', data.metaTitle, data.metaDesc);
  }, [lang, data]);

  const icons = [Award, Users, ShieldCheck, Handshake];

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

      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
            {data.benefitsTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.benefits.map((b, idx) => {
              const Icon = icons[idx] || Handshake;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#0F294A] text-[#00A8E8] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F294A]">{b.title}</h3>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#00A8E8]">
                {tier.target}
              </div>
              <h3 className="mt-2 text-xl font-extrabold text-[#0F294A]">{tier.name}</h3>
              <ul className="mt-5 space-y-3 text-sm text-[#1E293B]">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 text-sm font-bold uppercase tracking-wider text-[#00A8E8]">
            {data.formTitle}
          </div>
          <LeadForm source="partners_application" presetTopic={data.formTitle} />
        </div>
      </section>
    </div>
  );
};

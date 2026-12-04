import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { trackGoal } from '../lib/analytics';

interface LeadFormProps {
  source?: string;
  presetTopic?: string;
  compact?: boolean;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const STATUS_COPY = {
  ru: {
    submitting: 'Отправка...',
    error: 'Не удалось отправить запрос. Пожалуйста, напишите нам напрямую в Telegram.',
  },
  zh: {
    submitting: '正在提交...',
    error: '提交失败，请稍后重试或直接通过 Telegram 联系我们。',
  },
  en: {
    submitting: 'Submitting...',
    error: 'Submission failed. Please try again or reach us directly on Telegram.',
  },
};

export const LeadForm: React.FC<LeadFormProps> = ({
  source = 'inline_form',
  presetTopic = '',
  compact = false,
}) => {
  const { lang, t } = useLang();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [brief, setBrief] = useState(presetTopic);
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck || !name.trim() || !contact.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
    const isConfiguredKey =
      Boolean(accessKey) && !accessKey.toLowerCase().includes('your_') && accessKey.length >= 16;

    try {
      if (isConfiguredKey) {
        const res = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[ZCGIS ${lang.toUpperCase()}] New B2B Inquiry (${source})`,
            from_name: 'ZCGIS Central Asia Portal',
            name: name.trim(),
            company: company.trim() || '-',
            contact: contact.trim(),
            message: brief.trim() || '-',
            language: lang,
            source,
            botcheck: false,
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission rejected');
        }
      }

      trackGoal('submit_lead_form', { lang, source });
      setSubmitted(true);
    } catch {
      setErrorMsg(STATUS_COPY[lang].error);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
        <CheckCircle2 className="w-12 h-12 text-[#00A8E8] mx-auto" />
        <h3 className="mt-4 text-xl font-bold text-[#0F294A]">{t.leadForm.successTitle}</h3>
        <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">{t.leadForm.successBody}</p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setCompany('');
            setContact('');
            setBrief('');
            setErrorMsg(null);
          }}
          className="mt-6 px-6 py-2.5 rounded-lg border border-[#0F294A] text-[#0F294A] hover:bg-[#0F294A] hover:text-white text-sm font-semibold transition-colors"
        >
          {t.leadForm.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? 'space-y-4' : 'bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4'}
    >
      {/* Web3Forms Honeypot Anti-Spam Field */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {!compact && (
        <div className="mb-2">
          <h2 className="text-2xl font-bold text-[#0F294A]">{t.leadForm.title}</h2>
          <p className="mt-1.5 text-sm text-[#64748B]">{t.leadForm.subtitle}</p>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-lg bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
            {t.leadForm.nameLabel} *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.leadForm.namePlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8] focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
            {t.leadForm.companyLabel}
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={t.leadForm.companyPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
          {t.leadForm.contactLabel} *
        </label>
        <input
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={t.leadForm.contactPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8] focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
          {t.leadForm.briefLabel}
        </label>
        <textarea
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={t.leadForm.briefPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8] focus:border-transparent resize-none"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-w-fit whitespace-nowrap px-7 py-3 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] disabled:opacity-65 text-white text-sm font-semibold shadow-sm transition-colors"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? STATUS_COPY[lang].submitting : t.leadForm.submit}</span>
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
          <ShieldCheck className="w-4 h-4 text-[#00A8E8] shrink-0" />
          {t.leadForm.note}
        </span>
      </div>
    </form>
  );
};

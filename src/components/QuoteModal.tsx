import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { LeadForm } from './LeadForm';

interface QuoteModalProps {
  open: boolean;
  topic?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ open, topic, onClose }) => {
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F294A]/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.leadForm.title}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F294A] px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">{t.leadForm.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-[#64748B] mb-4">{t.leadForm.subtitle}</p>
          <LeadForm source="quote_modal" presetTopic={topic} compact />
        </div>
      </div>
    </div>
  );
};

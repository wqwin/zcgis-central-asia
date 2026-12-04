import React from 'react';
import { Send, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { CHANNELS, trackGoal } from '../lib/analytics';

export const FloatingWidgets: React.FC<{ hideMobileBar?: boolean }> = ({
  hideMobileBar = false,
}) => {
  const { lang, t, openQuoteModal } = useLang();

  return (
    <>
      {/* Desktop Floating Telegram + WhatsApp */}
      <div className="hidden md:flex fixed right-6 bottom-6 z-40 flex-col gap-3">
        <a
          href={CHANNELS.telegram}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoal('click_telegram', { lang, source: 'floating_desktop' })}
          aria-label="Telegram"
          title="Telegram"
          className="w-12 h-12 rounded-full bg-[#26A5E4] hover:bg-[#1e90cc] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <Send className="w-5 h-5" />
        </a>
        <a
          href={CHANNELS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoal('click_whatsapp', { lang, source: 'floating_desktop' })}
          aria-label="WhatsApp"
          title="WhatsApp"
          className="w-12 h-12 rounded-full bg-[#0F294A] hover:bg-[#173A66] text-white border border-white/15 shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5 text-[#25D366]" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar (<768px): Strict 40% Telegram + 60% Quote CTA */}
      {!hideMobileBar && (
        <div
          className="md:hidden fixed inset-x-0 bottom-0 z-50 flex h-14 shadow-[0_-4px_20px_rgba(15,41,74,0.2)]"
          role="region"
          aria-label="Mobile conversion bar"
        >
          <a
            href={CHANNELS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGoal('click_telegram', { lang, source: 'mobile_sticky_bar' })}
            className="w-[40%] bg-[#26A5E4] active:bg-[#1d8ec9] text-white font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap px-2"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>{t.mobileBar.telegram}</span>
          </a>
          <button
            type="button"
            onClick={() => openQuoteModal('mobile_sticky_bar')}
            className="w-[60%] bg-[#00A8E8] active:bg-[#2563EB] text-white font-semibold text-sm flex items-center justify-center whitespace-nowrap px-3"
          >
            {t.mobileBar.quote}
          </button>
        </div>
      )}
    </>
  );
};

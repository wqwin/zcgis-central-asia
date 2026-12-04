import React, { createContext, useContext, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRANSLATIONS, type Lang, type TranslationDict } from './translations';
import { trackGoal } from '../lib/analytics';

interface LanguageContextValue {
  lang: Lang;
  t: TranslationDict;
  switchLang: (next: Lang) => void;
  pathFor: (subpath?: string) => string;
  openQuoteModal: (presetTopic?: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{
  lang: Lang;
  onOpenQuote: (topic?: string) => void;
  children: React.ReactNode;
}> = ({ lang, onOpenQuote, children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const switchLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      trackGoal('switch_language', { from: lang, to: next });
      const rest = location.pathname.replace(/^\/(ru|zh|en)(\/|$)/, '/');
      const target = `/${next}${rest === '/' ? '/' : rest}${location.search}${location.hash}`;
      navigate(target);
    },
    [lang, location.pathname, location.search, location.hash, navigate]
  );

  const pathFor = useCallback(
    (subpath = '') => {
      const clean = subpath.replace(/^\/+/, '');
      return clean ? `/${lang}/${clean}` : `/${lang}/`;
    },
    [lang]
  );

  const openQuoteModal = useCallback(
    (presetTopic?: string) => {
      trackGoal('open_quote_modal', { lang, topic: presetTopic || 'general' });
      onOpenQuote(presetTopic);
    },
    [lang, onOpenQuote]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        t: TRANSLATIONS[lang],
        switchLang,
        pathFor,
        openQuoteModal,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}

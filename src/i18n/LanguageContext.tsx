import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Locale, UiTranslation } from './types';
import { uiTranslations } from './ui';

const STORAGE_KEY = 'asliddin_portfolio_locale';

function isValidLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'uz' || value === 'ru';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const queryLang = searchParams.get('lang')?.toLowerCase();
    if (isValidLocale(queryLang)) {
      window.localStorage.setItem(STORAGE_KEY, queryLang);
      return queryLang;
    }

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(stored)) {
      return stored;
    }
  } catch {
    // localStorage may be unavailable in restricted contexts
  }

  return 'en';
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: UiTranslation;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: uiTranslations.en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    const active = uiTranslations[locale];
    document.documentElement.lang = active.meta.htmlLang;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', active.meta.description);
    setMeta('meta[property="og:description"]', active.meta.description);
    setMeta('meta[name="twitter:description"]', active.meta.description);
    setMeta('meta[property="og:locale"]', active.meta.ogLocale);
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: uiTranslations[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

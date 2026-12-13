import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '../data/i18n/en.json';
import es from '../data/i18n/es.json';

const translations = { en, es };
const LanguageContext = createContext(null);

const isPlainObject = (value) => Object.prototype.toString.call(value) === '[object Object]';

const mergeWithFallback = (base, override) => {
  if (Array.isArray(base)) return Array.isArray(override) ? override : base;
  if (!isPlainObject(base)) return override ?? base;
  const result = { ...base };
  if (isPlainObject(override)) {
    Object.entries(override).forEach(([key, value]) => {
      result[key] = mergeWithFallback(base[key], value);
    });
  }
  return result;
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'en' || requested === 'es') return requested;
    try {
      const saved = window.localStorage.getItem('language');
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      // Storage may be disabled by browser privacy settings.
    }
    const preferred = navigator.languages?.[0] || navigator.language || 'en';
    return /^es(-|$)/i.test(preferred) ? 'es' : 'en';
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language;
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', language);
      window.history.replaceState(window.history.state, '', url);
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage(next) {
        setLanguage(next);
        try {
          window.localStorage.setItem('language', next);
        } catch {
          // The switch still works for this visit.
        }
      },
      t: mergeWithFallback(translations.es, translations[language] ?? {}),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

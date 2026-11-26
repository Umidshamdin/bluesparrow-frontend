import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { messages } from '../locales/messages.js';

const LanguageContext = createContext(null);
const supportedLanguages = ['az', 'en'];
const storageKey = 'drawing_lang';

function normalizeLanguage(value) {
  return supportedLanguages.includes(value) ? value : 'az';
}

export function LanguageProvider({ children }) {
  const [lang, updateLang] = useState(() => {
    try {
      return normalizeLanguage(localStorage.getItem(storageKey));
    } catch {
      return 'az';
    }
  });

  const setLang = useCallback(value => {
    updateLang(current => normalizeLanguage(
      typeof value === 'function' ? value(current) : value
    ));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(storageKey, lang);
    } catch {}
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: key => messages[lang]?.[key] ?? messages.az[key] ?? key
  }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
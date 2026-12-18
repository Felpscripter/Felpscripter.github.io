import { createContext, useContext, useEffect, useState } from 'react';

// English is the default language. Portuguese is only used when the
// visitor explicitly picks it in the header (and that choice is remembered).
const LanguageContext = createContext({ language: 'en', setLanguage: () => {} });

const initialLanguage = () => {
  try {
    return localStorage.getItem('language') === 'pt' ? 'pt' : 'en';
  } catch {
    return 'en';
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem('language', language);
    } catch {
      // Private browsing can block storage; the toggle still works for the visit.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

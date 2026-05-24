"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { type LanguageCode, type TranslationKey, translations } from "@/i18n/translations";

const LANGUAGE_STORAGE_KEY = "coderealm-language-v1";

type I18nContextValue = {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: TranslationKey) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");

  useEffect(() => {
    const loadLanguageId = window.setTimeout(() => {
      const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null;
      if (savedLanguage && savedLanguage in translations) {
        setLanguageState(savedLanguage);
      }
    }, 0);

    return () => window.clearTimeout(loadLanguageId);
  }, []);

  const value = useMemo<I18nContextValue>(() => ({
    language,
    setLanguage: (nextLanguage) => {
      setLanguageState(nextLanguage);
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    },
    t: (key) => translations[language][key],
  }), [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used inside I18nProvider");
  }

  return value;
}

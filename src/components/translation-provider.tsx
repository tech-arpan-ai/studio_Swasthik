
"use client";

import { useState, type ReactNode } from 'react';
import translations from '@/lib/translations.json';
import { TranslationContext } from '@/hooks/use-translation';

type Language = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu';

type TranslationKey = keyof typeof translations.en;

export type TranslationContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKey): string => {
    return translations[language]?.[key] || translations.en[key];
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

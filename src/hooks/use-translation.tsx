
"use client";

import { createContext, useContext, type Context } from 'react';
import translations from '@/lib/translations.json';
import { type TranslationContextType } from '@/components/translation-provider';

// The context is created in the provider file, but we can reference its type here.
// We cast it to the full type so that consumers of the hook have the correct type.
export const TranslationContext = createContext<TranslationContextType | undefined>(undefined) as Context<TranslationContextType>;


export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}

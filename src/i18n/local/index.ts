import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enCommon from './en/common';
import frCommon from './fr/common';
import enArtworks from './en/artworks';
import frArtworks from './fr/artworks';

export const resources = {
  fr: { 
    translation: { 
      ...frCommon,
      ...frArtworks
    } 
  },
  en: { 
    translation: { 
      ...enCommon,
      ...enArtworks
    } 
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    debug: false,
    interpolation: { escapeValue: false }
  });

export default i18n;

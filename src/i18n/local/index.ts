import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enCommon from './en/common';
import frCommon from './fr/common';
import enArtworks from './en/artworks';
import frArtworks from './fr/artworks';
import esCommon from './es/common';
import esArtworks from './es/artworks';
import woCommon from './wo/common';
import woArtworks from './wo/artworks';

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
  es: {
    translation: {
      ...esCommon,
      ...esArtworks
    }
  },
  wo: {
    translation: {
      ...woCommon,
      ...woArtworks
    }
  }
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

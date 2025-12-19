import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import fr from './locales/fr.json';

// Basic i18n init for RN/Expo; keeps everything in JSON files.
i18n.use(initReactI18next).init({
  lng: 'fr',
  fallbackLng: 'en',
  resources: {
    fr: { translation: fr },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false, // not needed for React
  },
});

export default i18n;


import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './en/translation.json';
import swTranslation from './sw/translation.json';

const resources = {
  en: {
    translation: enTranslation,
  },
  sw: {
    translation: swTranslation,
  },
};

const getInitialLanguage = (): 'en' | 'sw' => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const saved = window.localStorage.getItem('baoms_language');
      if (saved === 'sw' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  return 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

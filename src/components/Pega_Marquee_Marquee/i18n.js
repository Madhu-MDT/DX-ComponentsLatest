import i18next from 'i18next';
import i18nextBrowserLanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

i18next
  .use(initReactI18next)
  .use(i18nextBrowserLanguageDetector)
  .init({
    resources: {
      en: {
        translation: {
          marqueeText: 'Hi,How are you'
        }
      },
      fr: {
        translation: {
          marqueeText: 'salut comment vas-tu'
        }
      },
      hi: {
        translation: {
          marqueeText: 'हैलो, क्या हाल हैं'
        }
      },
      de: {
        translation: {
          marqueeText: 'hallo, wie geht es dir'
        }
      }
    },
    fallbackLng: 'en',
    debug: true
  });

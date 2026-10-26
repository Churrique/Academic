import i18next from 'i18next';

import es from './locales/es.json';
import en from './locales/en.json';
import cs from './locales/cs.json';

const resources = {
  es: { translation: es },
  en: { translation: en },
  cs: { translation: cs },
};

export async function getT(locale: string) {
  const supportedLocale = ['es', 'en', 'cs'].includes(locale)
    ? locale
    : 'es';

  const instance = i18next.createInstance();

  await instance.init({
    lng: supportedLocale,
    fallbackLng: 'es',
    supportedLngs: ['es', 'en', 'cs'],
    resources,
    interpolation: {
      // Las traducciones son textos propios, no HTML confiable.
      // Escapa los valores dinámicos al insertarlos en HTML según
      // el contexto y evita inyectarlos mediante set:html.
      escapeValue: false
    },
  });

  return instance.getFixedT(supportedLocale);
}
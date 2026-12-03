import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import enCommon from './locales/en/common.json'
import enDashboard from './locales/en/dashboard.json'

import arCommon from './locales/ar/common.json'
import arDashboard from './locales/ar/dashboard.json'

import frCommon from './locales/fr/common.json'
import frDashboard from './locales/fr/dashboard.json'

const resources = {
    en: {
        common: enCommon,
        dashboard: enDashboard,
    },

    ar: {
        common: arCommon,
        dashboard: arDashboard,
    },

    fr: {
        common: frCommon,
        dashboard: frDashboard,
    },
}

const supportedLanguages = ['en', 'ar', 'fr']

function getInitialLanguage() {
    const savedLanguage = localStorage.getItem('language')

    return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en'
}

export function applyLanguageSettings(language) {
    const normalizedLanguage = supportedLanguages.includes(language)
        ? language
        : 'en'

    const root = document.documentElement

    root.lang = normalizedLanguage
    root.dir = normalizedLanguage === 'ar' ? 'rtl' : 'ltr'
}

const initialLanguage = getInitialLanguage()

// Apply direction before the React application renders.
applyLanguageSettings(initialLanguage)

i18n.use(initReactI18next).init({
    resources,

    lng: initialLanguage,

    fallbackLng: 'en',

    supportedLngs: supportedLanguages,

    defaultNS: 'common',

    ns: ['common', 'dashboard'],

    interpolation: {
        escapeValue: false,
    },
})

// Keep the document synchronized with i18next.
i18n.on('languageChanged', (language) => {
    applyLanguageSettings(language)

    localStorage.setItem('language', language)
})

export default i18n

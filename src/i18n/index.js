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

i18n.use(initReactI18next).init({
    resources,

    lng: localStorage.getItem('language') || 'en',

    fallbackLng: 'en',

    defaultNS: 'common',

    interpolation: {
        escapeValue: false,
    },
})

export default i18n

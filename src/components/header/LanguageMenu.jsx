import { useTranslation } from 'react-i18next'

const languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'Français' },
]

function LanguageMenu({ languageMenuRef, onClose }) {
    const { i18n } = useTranslation()

    const currentLanguage = i18n.resolvedLanguage || 'en'

    const changeLanguage = async (language) => {
        if (language === currentLanguage) {
            onClose()
            return
        }

        await i18n.changeLanguage(language)

        onClose()
    }

    return (
        <div
            ref={languageMenuRef}
            className="absolute top-20 inset-e-4 w-40 rounded-lg border border-border bg-background shadow-lg"
        >
            <ul className="flex flex-col p-2">
                {languages.map((language) => (
                    <li key={language.code}>
                        <button
                            type="button"
                            onClick={() => changeLanguage(language.code)}
                            aria-current={
                                currentLanguage === language.code
                                    ? 'true'
                                    : undefined
                            }
                            className={`w-full rounded-lg p-2 text-start ${
                                currentLanguage === language.code
                                    ? 'bg-muted text-foreground'
                                    : 'text-secondary-foreground hover:bg-muted'
                            }`}
                        >
                            {language.label}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default LanguageMenu

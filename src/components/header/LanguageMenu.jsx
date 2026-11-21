import i18n from 'i18next'

function LanguageMenu({ languageMenuRef }) {
    const language = i18n.language

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng)
        localStorage.setItem('language', lng)

        // Change document direction
        document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr'
        document.documentElement.lang = lng

        setShowLanguageMenu(false)
    }

    return (
        <div
            className="absolute top-20 end-4 w-40 bg-background border border-border rounded-lg shadow-lg"
            ref={languageMenuRef}
        >
            <ul className="flex flex-col p-2">
                {/* English */}
                <li>
                    <button
                        className={`w-full p-2 text-start rounded-lg ${
                            language === 'en'
                                ? 'bg-muted text-foreground'
                                : 'text-secondary-foreground hover:bg-muted'
                        }`}
                        onClick={() => changeLanguage('en')}
                    >
                        English
                    </button>
                </li>

                {/* Arabic */}
                <li>
                    <button
                        className={`w-full p-2 text-start rounded-lg ${
                            language === 'ar'
                                ? 'bg-muted text-foreground'
                                : 'text-secondary-foreground hover:bg-muted'
                        }`}
                        onClick={() => changeLanguage('ar')}
                    >
                        العربية
                    </button>
                </li>

                {/* French */}
                <li>
                    <button
                        className={`w-full p-2 text-start rounded-lg ${
                            language === 'fr'
                                ? 'bg-muted text-foreground'
                                : 'text-secondary-foreground hover:bg-muted'
                        }`}
                        onClick={() => changeLanguage('fr')}
                    >
                        Français
                    </button>
                </li>
            </ul>
        </div>
    )
}

export default LanguageMenu

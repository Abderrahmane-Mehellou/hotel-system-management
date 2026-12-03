import { createContext, useEffect, useMemo, useState } from 'react'

export const settingsContext = createContext(null)

const THEME_STORAGE_KEY = 'theme'

function getInitialTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)

    return savedTheme === 'dark' ? 'dark' : 'light'
}

function SettingsProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme)

    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === 'light' ? 'dark' : 'light'
        )
    }

    useEffect(() => {
        const root = document.documentElement

        root.classList.toggle('dark', theme === 'dark')
        root.style.colorScheme = theme

        localStorage.setItem(THEME_STORAGE_KEY, theme)
    }, [theme])

    const value = useMemo(
        () => ({
            theme,
            setTheme,
            toggleTheme,
        }),
        [theme]
    )

    return (
        <settingsContext.Provider value={value}>
            {children}
        </settingsContext.Provider>
    )
}

export default SettingsProvider

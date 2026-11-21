import { useEffect, useState } from 'react'
import { createContext } from 'react'

export const settingsContext = createContext()

function SettingsProvider({ children }) {
    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
    }

    useEffect(() => {
        document.documentElement.classList.remove(
            theme === 'light' ? 'dark' : 'light'
        )
        document.documentElement.classList.add(theme)
    }, [theme])

    return (
        <settingsContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </settingsContext.Provider>
    )
}

export default SettingsProvider

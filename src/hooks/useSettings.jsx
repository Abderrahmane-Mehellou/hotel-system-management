import { useContext } from 'react'
import { settingsContext } from '../context/SettingsProvider'

function useSettings() {
    const context = useContext(settingsContext)

    if (context === null) {
        throw new Error('useSettings must be used within a SettingsProvider')
    }

    return context
}

export default useSettings

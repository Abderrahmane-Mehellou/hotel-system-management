import { useContext } from 'react'
import { settingsContext } from '../context/SettingsProvider'

function useSettings() {
    const settigs = useContext(settingsContext)

    if (!settigs) {
        throw new Error('useSettings must be used within a SettingsProvider')
    }
    return settigs
}

export default useSettings

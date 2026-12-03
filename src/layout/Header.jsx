import {
    Bell,
    ChevronDown,
    ChevronUp,
    Languages,
    Moon,
    Sun,
    UserCircle,
} from 'lucide-react'

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useSettings from '../hooks/useSettings'
import { NavLink, useLocation } from 'react-router-dom'
import LanguageMenu from '../components/header/LanguageMenu'
import UserMenu from '../components/header/UserMenu'

function Header({ collapsed }) {
    const { theme, toggleTheme } = useSettings()
    const { t } = useTranslation('common')

    const [showLanguageMenu, setShowLanguageMenu] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false)

    const location = useLocation()

    const userMenuRef = useRef(null)
    const languageMenuRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                userMenuRef.current &&
                !userMenuRef.current.contains(event.target)
            ) {
                setShowUserMenu(false)
            }

            if (
                languageMenuRef.current &&
                !languageMenuRef.current.contains(event.target)
            ) {
                setShowLanguageMenu(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const pageTitles = {
        '/': 'navigation.overview',
        '/reservations': 'navigation.reservations',
        '/calendar': 'navigation.calendar',
        '/rooms': 'navigation.rooms',
        '/guests': 'navigation.guests',
        '/staff': 'navigation.staff',
        '/housekeeping': 'navigation.housekeeping',
        '/notifications': 'navigation.notifications',
        '/payments': 'navigation.payments',
        '/reports': 'navigation.reports',
        '/settings': 'navigation.settings',
    }

    const pageTitleKey = pageTitles[location.pathname] || 'navigation.overview'

    const pageTitle = t(pageTitleKey)

    return (
        <header
            className={`fixed top-0 inset-s-0 z-50 flex flex-row items-center justify-between w-full h-20 px-4 bg-background border-b border-border ${collapsed ? 'desktop:start-[72px]  desktop:w-[calc(100%_-_72px)]' : 'desktop:start-[15%] desktop:w-[calc(85%)]'} transition-all duration-300 ease-in-out`}
        >
            <div>
                <h1 className="text-2xl font-bold text-foreground">
                    {pageTitle}
                </h1>
            </div>

            <div className="flex items-center gap-2 bg-background">
                <NavLink
                    to="notifications"
                    className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    aria-label={t('actions.notifications')}
                >
                    <Bell className="w-7 h-7" />
                </NavLink>

                <button
                    className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    onClick={() => setShowLanguageMenu((prev) => !prev)}
                    aria-label={t('actions.language')}
                >
                    <Languages className="w-7 h-7" />
                </button>

                <button
                    className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    onClick={toggleTheme}
                    aria-label={t('actions.theme')}
                >
                    {theme === 'dark' ? (
                        <Sun className="w-7 h-7" />
                    ) : (
                        <Moon className="w-7 h-7" />
                    )}
                </button>

                <button
                    className="flex flex-row items-center w-auto gap-3 p-2 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    onClick={() => setShowUserMenu((prev) => !prev)}
                >
                    <UserCircle className="w-7 h-7" />

                    <span className="flex flex-col items-start text-sm font-medium">
                        <p className="text-sm font-medium text-foreground">
                            John Doe
                        </p>

                        <p className="text-xs text-secondary-foreground">
                            {t('roles.admin')}
                        </p>
                    </span>
                    {!showUserMenu ? (
                        <ChevronDown className="w-4 h-4 text-foreground" />
                    ) : (
                        <ChevronUp className="w-4 h-4 text-foreground" />
                    )}
                </button>
            </div>

            {showLanguageMenu && (
                <LanguageMenu
                    languageMenuRef={languageMenuRef}
                    onClose={() => setShowLanguageMenu(false)}
                />
            )}

            {showUserMenu && <UserMenu userMenuRef={userMenuRef} />}
        </header>
    )
}

export default Header

import {
    Bell,
    Building2,
    Check,
    ChevronDown,
    ChevronUp,
    Languages,
    Moon,
    Sun,
    UserCircle,
} from 'lucide-react'

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'

import useSettings from '../hooks/useSettings'
import { useAuth } from '../context/AuthProvider'
import { useHotel } from '../context/HotelProvider'

import LanguageMenu from '../components/header/LanguageMenu'
import UserMenu from '../components/header/UserMenu'

function Header({ collapsed }) {
    const { theme, toggleTheme } = useSettings()
    const { t } = useTranslation('common')

    const { user } = useAuth()

    const { hotels, selectedHotel, selectHotel } = useHotel()

    const [showLanguageMenu, setShowLanguageMenu] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [showHotelMenu, setShowHotelMenu] = useState(false)

    const location = useLocation()

    const userMenuRef = useRef(null)
    const languageMenuRef = useRef(null)
    const hotelMenuRef = useRef(null)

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

            if (
                hotelMenuRef.current &&
                !hotelMenuRef.current.contains(event.target)
            ) {
                setShowHotelMenu(false)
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

    const userName =
        [user?.firstName, user?.lastName].filter(Boolean).join(' ') ||
        user?.email ||
        ''

    const userRole = selectedHotel?.membership?.role

    const handleHotelSelect = (hotelId) => {
        selectHotel(hotelId)
        setShowHotelMenu(false)
    }

    return (
        <header
            className={`fixed top-0 inset-s-0 z-50 flex flex-row items-center justify-between w-full h-20 px-4 bg-background border-b border-border ${
                collapsed
                    ? 'desktop:start-[72px] desktop:w-[calc(100%_-_72px)]'
                    : 'desktop:start-[15%] desktop:w-[calc(85%)]'
            } transition-all duration-300 ease-in-out`}
        >
            {/* Page title and hotel switcher */}
            <div className="flex items-center gap-4 min-w-0">
                <h1 className="text-xl md:text-2xl font-bold text-foreground whitespace-nowrap">
                    {pageTitle}
                </h1>

                <div
                    className="relative"
                    ref={hotelMenuRef}
                >
                    <button
                        type="button"
                        onClick={() => setShowHotelMenu((prev) => !prev)}
                        className="flex items-center gap-2 p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                        aria-expanded={showHotelMenu}
                        aria-label="Select hotel"
                    >
                        <Building2 className="w-5 h-5 text-primary shrink-0" />

                        <span className="hidden sm:flex flex-col items-start min-w-0">
                            <span className="text-sm font-semibold text-foreground max-w-36 truncate">
                                {selectedHotel?.name || 'Select hotel'}
                            </span>

                            <span className="text-xs text-secondary-foreground">
                                {userRole
                                    ? t(`roles.${userRole}`, {
                                          defaultValue: userRole,
                                      })
                                    : ''}
                            </span>
                        </span>

                        {showHotelMenu ? (
                            <ChevronUp className="w-4 h-4" />
                        ) : (
                            <ChevronDown className="w-4 h-4" />
                        )}
                    </button>

                    {showHotelMenu && (
                        <div className="absolute top-full start-0 mt-2 w-64 max-h-80 overflow-y-auto rounded-xl border border-border bg-background shadow-lg z-[60]">
                            <div className="p-3 border-b border-border">
                                <p className="text-sm font-semibold text-foreground">
                                    Select a hotel
                                </p>
                                <p className="text-xs text-secondary-foreground mt-1">
                                    Choose your workspace
                                </p>
                            </div>

                            {hotels.length > 0 ? (
                                <div className="p-1">
                                    {hotels.map((hotel) => {
                                        const isSelected =
                                            hotel.id === selectedHotel?.id

                                        return (
                                            <button
                                                key={hotel.id}
                                                type="button"
                                                onClick={() =>
                                                    handleHotelSelect(hotel.id)
                                                }
                                                className="flex items-center justify-between w-full gap-3 p-3 rounded-lg text-start hover:bg-muted transition-colors"
                                            >
                                                <span className="flex flex-col min-w-0">
                                                    <span className="text-sm font-medium text-foreground truncate">
                                                        {hotel.name}
                                                    </span>

                                                    <span className="text-xs text-secondary-foreground">
                                                        {t(
                                                            `roles.${hotel.membership?.role}`,
                                                            {
                                                                defaultValue:
                                                                    hotel
                                                                        .membership
                                                                        ?.role ||
                                                                    '',
                                                            }
                                                        )}
                                                    </span>
                                                </span>

                                                {isSelected && (
                                                    <Check className="w-4 h-4 text-primary shrink-0" />
                                                )}
                                            </button>
                                        )
                                    })}
                                </div>
                            ) : (
                                <p className="p-4 text-sm text-secondary-foreground">
                                    No hotels available
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Header actions */}
            <div className="flex items-center gap-2 bg-background">
                <NavLink
                    to="/notifications"
                    className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    aria-label={t('actions.notifications')}
                >
                    <Bell className="w-6 h-6" />
                </NavLink>

                <div
                    className="relative"
                    ref={languageMenuRef}
                >
                    <button
                        type="button"
                        className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                        onClick={() => setShowLanguageMenu((prev) => !prev)}
                        aria-label={t('actions.language')}
                    >
                        <Languages className="w-6 h-6" />
                    </button>

                    {showLanguageMenu && (
                        <LanguageMenu
                            languageMenuRef={languageMenuRef}
                            onClose={() => setShowLanguageMenu(false)}
                        />
                    )}
                </div>

                <button
                    type="button"
                    className="p-3 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                    onClick={toggleTheme}
                    aria-label={t('actions.theme')}
                >
                    {theme === 'dark' ? (
                        <Sun className="w-6 h-6" />
                    ) : (
                        <Moon className="w-6 h-6" />
                    )}
                </button>

                <div
                    className="relative"
                    ref={userMenuRef}
                >
                    <button
                        type="button"
                        className="flex items-center gap-3 p-2 text-foreground rounded-lg hover:bg-muted border-2 border-border"
                        onClick={() => setShowUserMenu((prev) => !prev)}
                    >
                        <UserCircle className="w-7 h-7" />

                        <span className="hidden md:flex flex-col items-start text-sm font-medium">
                            <span className="text-sm font-medium text-foreground">
                                {userName}
                            </span>

                            <span className="text-xs text-secondary-foreground">
                                {userRole
                                    ? t(`roles.${userRole}`, {
                                          defaultValue: userRole,
                                      })
                                    : ''}
                            </span>
                        </span>

                        {showUserMenu ? (
                            <ChevronUp className="w-4 h-4" />
                        ) : (
                            <ChevronDown className="w-4 h-4" />
                        )}
                    </button>

                    {showUserMenu && <UserMenu userMenuRef={userMenuRef} />}
                </div>
            </div>
        </header>
    )
}

export default Header

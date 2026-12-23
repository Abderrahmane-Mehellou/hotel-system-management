import {
    LayoutDashboard,
    CalendarDays,
    Calendar,
    BedDouble,
    UsersRound,
    UserRoundCog,
    Sparkles,
    Package,
    CreditCard,
    LineChart,
    Settings,
    Bell,
    ChevronRight,
    ChevronLeft,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'
import NavigationItem from '../components/sidebar/NavigationItem'
import Footer from '../components/sidebar/Footer'
import LogoContainer from '../components/sidebar/LogoContainer'
import CollapsedArrows from '../components/sidebar/CollapsedArrows'

const navigation = [
    {
        to: '/',
        label: 'navigation.overview',
        icon: LayoutDashboard,
    },
    {
        to: '/reservations',
        label: 'navigation.reservations',
        icon: CalendarDays,
    },
    {
        to: '/calendar',
        label: 'navigation.calendar',
        icon: Calendar,
    },
    {
        to: '/rooms',
        label: 'navigation.rooms',
        icon: BedDouble,
    },
    {
        to: '/guests',
        label: 'navigation.guests',
        icon: UsersRound,
    },
    {
        to: '/staff',
        label: 'navigation.staff',
        icon: UserRoundCog,
    },
    {
        to: '/housekeeping',
        label: 'navigation.housekeeping',
        icon: Sparkles,
    },
    {
        to: '/inventory',
        label: 'navigation.inventory',
        icon: Package,
    },
    {
        to: '/notifications',
        label: 'navigation.notifications',
        icon: Bell,
    },
    {
        to: '/payments',
        label: 'navigation.payments',
        icon: CreditCard,
    },
    {
        to: '/reports',
        label: 'navigation.reports',
        icon: LineChart,
    },
    {
        to: '/settings',
        label: 'navigation.settings',
        icon: Settings,
    },
]

function Sidebar({ collapsed, setCollapsed }) {
    const { t, i18n } = useTranslation('common')

    return (
        <aside
            className={`
                hidden
                fixed
                top-0
                inset-s-0
                z-40
                desktop:flex
                flex-col
                h-screen
                bg-background
                border-e
                border-border
                transition-all
                duration-300
                ease-in-out
                ${collapsed ? 'w-18' : 'w-[15%]'}
            `}
        >
            <CollapsedArrows
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />
            <LogoContainer collapsed={collapsed} />

            {/* <button
                type="button"
                onClick={() => setCollapsed(!collapsed)}
                aria-label={
                    collapsed
                        ? t('actions.expandSidebar')
                        : t('actions.collapseSidebar')
                }
                className="
                    absolute
                    top-20collapsed
                    -end-4
                    flex
                    items-center
                    justify-center
                    w-8
                    h-8
                    bg-background
                    border
                    border-border
                    rounded-full
                    text-foreground
                    shadow-sm
                    hover:bg-muted
                    transition-colors
                    z-50
                "
            >
                {isRTL ? (
                    collapsed ? (
                        <ChevronLeft className="w-4 h-4" />
                    ) : (
                        <ChevronRight className="w-4 h-4" />
                    )
                ) : collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                ) : (
                    <ChevronLeft className="w-4 h-4" />
                )}
            </button> */}

            <nav className="flex flex-col gap-1 p-3 mt-4 overflow-y-auto">
                {navigation.map(({ to, label, icon: Icon }) => (
                    <NavigationItem
                        key={to}
                        to={to}
                        label={label}
                        icon={Icon}
                        collapsed={collapsed}
                    />
                ))}
            </nav>
            <Footer collapsed={collapsed} />
        </aside>
    )
}

export default Sidebar

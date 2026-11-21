import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function NavigationItem({ to, label, icon: Icon, collapsed }) {
    const { t } = useTranslation('common')
    return (
        <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={collapsed ? t(label) : undefined}
            className={({ isActive }) =>
                `
                                flex
                                items-center
                                h-10
                                rounded-lg
                                transition-colors
                                ${collapsed ? 'justify-center px-0' : 'px-3'}
                                ${
                                    isActive
                                        ? 'bg-muted text-primary'
                                        : 'text-foreground hover:bg-muted'
                                }
                                `
            }
        >
            <Icon className="w-5 h-5 shrink-0" />

            <span
                className={`
                                    ms-3
                                    text-sm
                                    font-medium
                                    whitespace-nowrap
                                    transition-all
                                    duration-200
                                    ${
                                        collapsed
                                            ? 'opacity-0 w-0 overflow-hidden'
                                            : 'opacity-100 w-auto'
                                    }
                                `}
            >
                {t(label)}
            </span>
        </NavLink>
    )
}

export default NavigationItem

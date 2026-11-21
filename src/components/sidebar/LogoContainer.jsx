import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import logo from '../../assets/logo.png'

function LogoContainer({ collapsed }) {
    const { t } = useTranslation('common')

    return (
        <NavLink
            to="/"
            className={({ isActive }) =>
                `
                    flex
                    items-center
                    h-20
                    px-4
                    border-b
                    border-border
                    shrink-0
                    overflow-hidden
                    transition-colors
                    ${isActive ? 'bg-muted' : ''}
                    `
            }
        >
            <img
                src={logo}
                alt={t('appName')}
                className="
                        w-12
                        h-12
                        min-w-12
                        object-contain
                    "
            />

            <div
                className={`
                        ms-3
                        whitespace-nowrap
                        transition-all
                        duration-300
                        ${collapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'}
                    `}
            >
                <span className="text-lg text-foreground font-semibold font-serif">
                    {t('appName')}
                </span>

                <p className="text-sm text-secondary-foreground">
                    {t('address')}
                </p>
            </div>
        </NavLink>
    )
}

export default LogoContainer

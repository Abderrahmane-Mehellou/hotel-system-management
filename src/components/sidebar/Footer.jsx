import { useTranslation } from 'react-i18next'
import { LogOut } from 'lucide-react'

function Footer({ collapsed }) {
    const { t } = useTranslation()

    return (
        <div
            className={`
                    flex
                    items-center
                    mt-auto
                    p-3
                    border-t
                    border-border
                    ${collapsed ? 'justify-center' : ''}
                `}
        >
            <button
                type="button"
                title={collapsed ? t('actions.logout') : undefined}
                className="
                        flex
                        items-center
                        w-full
                        h-10
                        rounded-lg
                        text-foreground
                        hover:bg-muted
                        transition-colors
                        ${
                            collapsed
                                ? 'justify-center'
                                : 'px-3'
                        }
                    "
            >
                <LogOut className="w-5 h-5 shrink-0" />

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
                    {t('actions.logout')}
                </span>
            </button>
        </div>
    )
}

export default Footer

import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function CollapsedArrows({ collapsed, setCollapsed }) {
    const { t, i18n } = useTranslation('common')
    const isRTL = i18n.language === 'ar'
    return (
        <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={
                collapsed
                    ? t('actions.expandSidebar')
                    : t('actions.collapseSidebar')
            }
            className="
                    absolute
                    top-20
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
                    cursor-pointer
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
        </button>
    )
}

export default CollapsedArrows

import { useTranslation } from 'react-i18next'

function Header() {
    const { t } = useTranslation('dashboard')
    return (
        <header className="flex flex-col justify-center w-full gap-2 px-[5%] py-6 sm:py-8">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-foreground">
                {t('header.wellcome')}, {t('header.name')}
                <span className="inline-block ms-1 animate-wave origin-[70%_70%]">
                    👋
                </span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
                {t('header.description')}
            </p>
        </header>
    )
}

export default Header

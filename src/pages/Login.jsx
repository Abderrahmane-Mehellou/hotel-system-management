import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

import { useAuth } from '../context/AuthProvider'

export default function Login() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation()

    const { login, isLoggingIn, loginError } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const errorMessage =
        loginError?.response?.data?.message ||
        (loginError ? t('auth.loginError') : null)

    async function handleSubmit(event) {
        event.preventDefault()

        try {
            await login({
                email: email.trim(),
                password,
            })

            const destination = location.state?.from
            const redirectTo = destination
                ? `${destination.pathname}${destination.search || ''}`
                : '/'

            navigate(redirectTo, { replace: true })
        } catch {
            // The error is exposed through loginError from AuthProvider.
        }
    }

    return (
        <main className="flex min-h-screen bg-background text-foreground">
            {/* Brand section */}
            <section className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-[#0D0D0B] p-12 text-white lg:flex xl:p-16">
                <div className="absolute -inset-e-32 -top-32 size-96 rounded-full border border-[#B08540]/20" />
                <div className="absolute -inset-e-20 -top-20 size-72 rounded-full border border-[#B08540]/20" />

                <div className="relative z-10">
                    <span className="font-serif text-3xl tracking-wide">
                        Hotel<span className="text-[#B08540]">Flow</span>
                    </span>
                </div>

                <div className="relative z-10 max-w-xl">
                    <div className="mb-6 h-1 w-16 bg-[#B08540]" />

                    <h1 className="mb-6 font-serif text-5xl leading-tight xl:text-6xl">
                        {t('auth.brandTitle')}
                    </h1>

                    <p className="max-w-md text-base leading-8 text-white/60">
                        {t('auth.brandDescription')}
                    </p>
                </div>

                <p className="relative z-10 text-sm text-white/40">
                    © {new Date().getFullYear()} HotelFlow. {t('auth.rights')}
                </p>
            </section>

            {/* Login form */}
            <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:max-w-[650px]">
                <div className="w-full max-w-md">
                    <div className="mb-10 lg:hidden">
                        <span className="font-serif text-3xl">
                            Hotel<span className="text-primary">Flow</span>
                        </span>
                    </div>

                    <div className="mb-8">
                        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            {t('auth.welcome')}
                        </p>

                        <h2 className="mb-3 text-3xl font-semibold tracking-tight">
                            {t('auth.loginTitle')}
                        </h2>

                        <p className="text-sm leading-6 text-muted-foreground">
                            {t('auth.loginDescription')}
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium"
                            >
                                {t('auth.email')}
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute inset-s-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                                />

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    dir="ltr"
                                    autoComplete="email"
                                    required
                                    maxLength={254}
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    placeholder="name@example.com"
                                    className="h-12 w-full rounded-lg border border-border bg-card ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium"
                            >
                                {t('auth.password')}
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                                />

                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    dir="ltr"
                                    autoComplete="current-password"
                                    required
                                    maxLength={128}
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="••••••••"
                                    className="h-12 w-full rounded-lg border border-border bg-card ps-11 pe-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((previous) => !previous)
                                    }
                                    aria-label={
                                        showPassword
                                            ? t('auth.hidePassword')
                                            : t('auth.showPassword')
                                    }
                                    className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {errorMessage && (
                            <div
                                role="alert"
                                className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
                            >
                                {errorMessage}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoggingIn
                                ? t('auth.signingIn')
                                : t('auth.signIn')}

                            {!isLoggingIn && <ArrowRight size={17} />}
                        </button>
                    </form>
                    <p className="mt-6 text-center text-sm text-muted-foreground">
                        {t('auth.noAccount')}{' '}
                        <Link
                            to="/register"
                            className="font-semibold text-primary hover:underline"
                        >
                            {t('auth.signUpLink')}
                        </Link>
                    </p>

                    <p className="mt-10 text-center text-xs text-muted-foreground">
                        {t('auth.secureAccess')}
                    </p>
                </div>
            </section>
        </main>
    )
}

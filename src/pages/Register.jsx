import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
    ArrowRight,
    Eye,
    EyeOff,
    User,
    Mail,
    LockKeyhole,
    Phone,
    Hotel,
    MapPin,
} from 'lucide-react'

import { register as registerService } from '../services/authService'

export default function Register() {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        hotelName: '',
        country: '',
        city: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [registrationResult, setRegistrationResult] = useState(null)

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setErrorMessage('')

        if (formData.password !== formData.confirmPassword) {
            setErrorMessage(t('auth.passwordMismatch'))
            return
        }

        if (formData.password.length < 8) {
            setErrorMessage(t('auth.passwordHint'))
            return
        }

        setIsSubmitting(true)

        try {
            const { confirmPassword, ...registrationData } = formData

            if (!registrationData.phone.trim()) {
                delete registrationData.phone
            } else {
                registrationData.phone = registrationData.phone.trim()
            }

            const response = await registerService({
                ...registrationData,
                firstName: registrationData.firstName.trim(),
                lastName: registrationData.lastName.trim(),
                email: registrationData.email.trim(),
                hotelName: registrationData.hotelName.trim(),
                country: registrationData.country.trim(),
                city: registrationData.city.trim(),
            })

            setRegistrationResult(response)
        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || t('auth.registrationError')
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    if (registrationResult) {
        const emailSent = registrationResult.data?.verificationEmailSent

        return (
            <main className="flex min-h-screen w-full items-center justify-center bg-background px-5 py-12 text-foreground">
                <div className="w-full max-w-md text-center">
                    <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Mail size={30} />
                    </div>

                    <h1 className="mb-4 text-3xl font-semibold">
                        {t('auth.checkEmail')}
                    </h1>

                    <p className="mb-4 text-sm leading-7 text-muted-foreground">
                        {emailSent
                            ? t('auth.checkEmailDescription')
                            : t('auth.verificationEmailFailed')}
                    </p>

                    <p
                        className="mb-8 text-sm font-medium"
                        dir="ltr"
                    >
                        {formData.email}
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        {t('auth.backToLogin')}
                        <ArrowRight size={17} />
                    </button>
                </div>
            </main>
        )
    }

    const inputClass =
        'h-12 w-full rounded-lg border border-border bg-card ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15'

    function renderInput({
        name,
        label,
        icon: Icon,
        type = 'text',
        placeholder = '',
        autoComplete,
        dir,
        maxLength,
        minLength,
        required = true,
    }) {
        return (
            <div>
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-medium"
                >
                    {label}
                </label>

                <div className="relative">
                    <Icon
                        size={18}
                        className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                        id={name}
                        name={name}
                        type={type}
                        dir={dir}
                        autoComplete={autoComplete}
                        required={required}
                        maxLength={maxLength}
                        minLength={minLength}
                        value={formData[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className={inputClass}
                    />
                </div>
            </div>
        )
    }

    function renderPassword(name, label, show, setShow, autoComplete) {
        return (
            <div>
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-medium"
                >
                    {label}
                </label>

                <div className="relative">
                    <LockKeyhole
                        size={18}
                        className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                        id={name}
                        name={name}
                        type={show ? 'text' : 'password'}
                        dir="ltr"
                        autoComplete={autoComplete}
                        required
                        minLength={8}
                        maxLength={72}
                        value={formData[name]}
                        onChange={handleChange}
                        className="h-12 w-full rounded-lg border border-border bg-card ps-11 pe-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />

                    <button
                        type="button"
                        onClick={() => setShow((previous) => !previous)}
                        aria-label={
                            show
                                ? t('auth.hidePassword')
                                : t('auth.showPassword')
                        }
                        className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                    >
                        {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
            </div>
        )
    }

    return (
        <main className="flex min-h-screen bg-background text-foreground">
            {/* Brand section */}
            <section className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-[#0D0D0B] p-12 text-white lg:flex xl:p-16">
                <div className="absolute -end-32 -top-32 size-96 rounded-full border border-[#B08540]/20" />
                <div className="absolute -end-20 -top-20 size-72 rounded-full border border-[#B08540]/20" />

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

            {/* Registration form */}
            <section className="flex min-h-0 flex-1 items-start justify-center px-5 py-6 sm:px-10 lg:h-screen lg:max-w-[700px] lg:overflow-y-auto">
                <div className="my-auto w-full max-w-lg">
                    <div className="mb-8 lg:hidden">
                        <span className="font-serif text-3xl">
                            Hotel<span className="text-primary">Flow</span>
                        </span>
                    </div>

                    <div className="mb-8">
                        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            {t('auth.welcome')}
                        </p>

                        <h2 className="mb-3 text-3xl font-semibold tracking-tight">
                            {t('auth.registerTitle')}
                        </h2>

                        <p className="text-sm leading-6 text-muted-foreground">
                            {t('auth.registerDescription')}
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-7"
                    >
                        {/* Account information */}
                        <div>
                            <h3 className="mb-4 text-sm font-semibold">
                                {t('auth.registerTitle')}
                            </h3>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {renderInput({
                                    name: 'firstName',
                                    label: t('auth.firstName'),
                                    icon: User,
                                    autoComplete: 'given-name',
                                    maxLength: 50,
                                })}

                                {renderInput({
                                    name: 'lastName',
                                    label: t('auth.lastName'),
                                    icon: User,
                                    autoComplete: 'family-name',
                                    maxLength: 50,
                                })}
                            </div>

                            <div className="mt-5 space-y-5">
                                {renderInput({
                                    name: 'email',
                                    label: t('auth.email'),
                                    icon: Mail,
                                    type: 'email',
                                    dir: 'ltr',
                                    autoComplete: 'email',
                                    maxLength: 254,
                                })}

                                {renderPassword(
                                    'password',
                                    t('auth.password'),
                                    showPassword,
                                    setShowPassword,
                                    'new-password'
                                )}

                                <p className="-mt-3 text-xs text-muted-foreground">
                                    {t('auth.passwordHint')}
                                </p>

                                {renderPassword(
                                    'confirmPassword',
                                    t('auth.confirmPassword'),
                                    showConfirmPassword,
                                    setShowConfirmPassword,
                                    'new-password'
                                )}

                                {renderInput({
                                    name: 'phone',
                                    label: t('auth.phoneOptional'),
                                    icon: Phone,
                                    type: 'tel',
                                    dir: 'ltr',
                                    autoComplete: 'tel',
                                    maxLength: 20,
                                    required: false,
                                })}
                            </div>
                        </div>

                        <div className="border-t border-border pt-6">
                            <h3 className="mb-4 text-sm font-semibold">
                                {t('auth.hotelDetails')}
                            </h3>

                            <div className="space-y-5">
                                {renderInput({
                                    name: 'hotelName',
                                    label: t('auth.hotelName'),
                                    icon: Hotel,
                                    maxLength: 100,
                                })}

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    {renderInput({
                                        name: 'country',
                                        label: t('auth.country'),
                                        icon: MapPin,
                                        autoComplete: 'country-name',
                                        maxLength: 100,
                                    })}

                                    {renderInput({
                                        name: 'city',
                                        label: t('auth.city'),
                                        icon: MapPin,
                                        autoComplete: 'address-level2',
                                        maxLength: 100,
                                    })}
                                </div>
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
                            disabled={isSubmitting}
                            className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? t('auth.registering')
                                : t('auth.register')}

                            {!isSubmitting && <ArrowRight size={17} />}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        {t('auth.haveAccount')}{' '}
                        <Link
                            to="/login"
                            className="font-semibold text-primary hover:underline"
                        >
                            {t('auth.signInLink')}
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    )
}

import { useEffect, useState } from 'react'
import {
    X,
    UserRound,
    CalendarDays,
    CreditCard,
    Clock3,
    Phone,
    Mail,
    BedDouble,
    FileText,
    AlertTriangle,
    CheckCircle2,
    LogIn,
    LogOut,
    UserX,
} from 'lucide-react'

import EditReservation from './EditReservation'

import useCancelReservation from '../../hooks/reservations/useCancelReservation'
import useConfirmReservation from '../../hooks/reservations/useConfirmReservation'
import useCheckInReservation from '../../hooks/reservations/useCheckInReservation'
import useCheckOutReservation from '../../hooks/reservations/useCheckOutReservation'
import useMarkReservationNoShow from '../../hooks/reservations/useMarkReservationNoShow'

function InfoItem({ label, value }) {
    return (
        <div className="min-w-0 space-y-1">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="break-words text-sm font-medium text-card-foreground">
                {value ?? '—'}
            </p>
        </div>
    )
}

function ReservationDetails({ item, onClose }) {
    const [showEditReservation, setShowEditReservation] = useState(false)
    const [showCancelConfirmation, setShowCancelConfirmation] = useState(false)
    const cancelMutation = useCancelReservation()
    const [showCheckInConfirmation, setShowCheckInConfirmation] =
        useState(false)
    const [showCheckOutConfirmation, setShowCheckOutConfirmation] =
        useState(false)
    const [showConfirmConfirmation, setShowConfirmConfirmation] =
        useState(false)
    const [showNoShowConfirmation, setShowNoShowConfirmation] = useState(false)

    const noShowMutation = useMarkReservationNoShow()
    const canMarkNoShow = item.status === 'Confirmed'
    const canCancelReservation = ['Pending', 'Confirmed'].includes(item.status)
    const canEditReservation = ['Pending', 'Confirmed'].includes(item.status)
    const confirmMutation = useConfirmReservation()
    const canConfirmReservation = item.status === 'Pending'
    const checkOutMutation = useCheckOutReservation()
    const canCheckOut = item.status === 'Checked In'

    const checkInMutation = useCheckInReservation()
    const canCheckIn = item.status === 'Confirmed'

    const checkIn = new Date(item.checkIn)
    const checkOut = new Date(item.checkOut)

    const isValidStayDates =
        !Number.isNaN(checkIn.getTime()) && !Number.isNaN(checkOut.getTime())

    const nights = isValidStayDates
        ? Math.max(0, Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24)))
        : null

    const formatDate = (date) => {
        if (Number.isNaN(date.getTime())) return '—'

        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
        })
    }

    const formatAmount = (amount) =>
        new Intl.NumberFormat('en', {
            style: 'currency',
            currency: item.currency || 'DZD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount ?? 0)

    const statusStyles = {
        Pending: 'bg-amber-500/10 text-amber-500',
        Confirmed: 'bg-blue-500/10 text-blue-500',
        'Checked In': 'bg-emerald-500/10 text-emerald-500',
        'Checked Out': 'bg-zinc-500/10 text-zinc-400',
        Cancelled: 'bg-red-500/10 text-red-500',
        'No Show': 'bg-orange-500/10 text-orange-500',
    }

    const paymentStyles = {
        Unpaid: 'bg-amber-500/10 text-amber-500',
        'Partially Paid': 'bg-orange-500/10 text-orange-500',
        Paid: 'bg-emerald-500/10 text-emerald-500',
        Refunded: 'bg-blue-500/10 text-blue-500',
    }

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') onClose(false)
        }

        document.addEventListener('keydown', handleEscape)

        return () => {
            document.removeEventListener('keydown', handleEscape)
        }
    }, [onClose])

    const handleCancelReservation = async () => {
        try {
            await cancelMutation.mutateAsync(item.id)
            onClose(false)
        } catch (error) {
            // The mutation error is displayed in the confirmation dialog.
        }
    }

    const handleConfirmReservation = async () => {
        try {
            await confirmMutation.mutateAsync(item.id)
            onClose(false)
        } catch (error) {
            // The mutation error is displayed in the confirmation dialog.
        }
    }

    const handleCheckIn = async () => {
        try {
            await checkInMutation.mutateAsync(item.id)
            onClose(false)
        } catch (error) {
            // The mutation error is displayed in the confirmation dialog.
        }
    }

    const handleCheckOut = async () => {
        try {
            await checkOutMutation.mutateAsync(item.id)
            onClose(false)
        } catch (error) {
            // The mutation error is displayed in the confirmation dialog.
        }
    }

    const handleMarkNoShow = async () => {
        try {
            await noShowMutation.mutateAsync(item.id)
            onClose(false)
        } catch (error) {
            // The mutation error is displayed in the confirmation dialog.
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose(false)
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="reservation-details-title"
                className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
                {/* Header */}
                <div className="flex shrink-0 items-start justify-between border-b border-border px-6 py-5">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                            <h2
                                id="reservation-details-title"
                                className="text-xl font-semibold text-card-foreground"
                            >
                                Reservation Details
                            </h2>

                            <span className="rounded-md bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-500">
                                {item.reference}
                            </span>
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Complete information about this reservation
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onClose(false)}
                        aria-label="Close reservation details"
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-card-foreground"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">
                    {/* Reservation Status */}
                    <section className="grid grid-cols-1 gap-5 rounded-xl border border-border bg-background p-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground">
                                Reservation status
                            </p>

                            <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                    statusStyles[item.status] ??
                                    'bg-muted text-muted-foreground'
                                }`}
                            >
                                {item.status}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground">
                                Payment status
                            </p>

                            <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                    paymentStyles[item.paymentStatus] ??
                                    'bg-muted text-muted-foreground'
                                }`}
                            >
                                {item.paymentStatus}
                            </span>
                        </div>
                    </section>

                    {/* Guest Information */}
                    <section className="rounded-xl border border-border bg-background p-5">
                        <div className="mb-5 flex items-center gap-2">
                            <UserRound
                                size={18}
                                className="text-amber-500"
                            />
                            <h3 className="text-sm font-semibold text-card-foreground">
                                Guest Information
                            </h3>
                        </div>

                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                            <div className="flex min-w-0 items-center gap-3 lg:w-1/3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-600 text-sm font-semibold text-white">
                                    {item.initials}
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-card-foreground">
                                        {item.name}
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Reservation guest
                                    </p>
                                </div>
                            </div>

                            <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Phone
                                        size={17}
                                        className="shrink-0 text-amber-500"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">
                                            Phone
                                        </p>
                                        <p className="break-all text-sm font-medium text-card-foreground">
                                            {item.phone || 'Not provided'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex min-w-0 items-center gap-3">
                                    <Mail
                                        size={17}
                                        className="shrink-0 text-amber-500"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">
                                            Email
                                        </p>
                                        <p className="break-all text-sm font-medium text-card-foreground">
                                            {item.email || 'Not provided'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-5">
                            <InfoItem
                                label="Adults"
                                value={item.adults ?? 0}
                            />
                            <InfoItem
                                label="Children"
                                value={item.children ?? 0}
                            />
                            <InfoItem
                                label="Total guests"
                                value={item.guests ?? 0}
                            />
                        </div>
                    </section>

                    {/* Stay Information */}
                    <section className="rounded-xl border border-border bg-background p-5">
                        <div className="mb-5 flex items-center gap-2">
                            <CalendarDays
                                size={18}
                                className="text-amber-500"
                            />
                            <h3 className="text-sm font-semibold text-card-foreground">
                                Stay Information
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-lg border border-border p-4">
                                <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                                    <CalendarDays size={15} />
                                    <span className="text-xs">Check-in</span>
                                </div>

                                <p className="text-sm font-semibold text-card-foreground">
                                    {formatDate(checkIn)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-border p-4">
                                <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                                    <CalendarDays size={15} />
                                    <span className="text-xs">Check-out</span>
                                </div>

                                <p className="text-sm font-semibold text-card-foreground">
                                    {formatDate(checkOut)}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-5">
                            <div className="flex items-start gap-2">
                                <Clock3
                                    size={16}
                                    className="mt-0.5 shrink-0 text-amber-500"
                                />
                                <InfoItem
                                    label="Duration"
                                    value={
                                        nights === null
                                            ? '—'
                                            : `${nights} ${nights === 1 ? 'night' : 'nights'}`
                                    }
                                />
                            </div>

                            <div className="flex items-start gap-2">
                                <BedDouble
                                    size={16}
                                    className="mt-0.5 shrink-0 text-amber-500"
                                />
                                <InfoItem
                                    label="Room"
                                    value={`${item.room} · ${item.roomType || '—'}`}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Payment Summary */}
                    <section className="rounded-xl border border-border bg-background p-5">
                        <div className="mb-5 flex items-center gap-2">
                            <CreditCard
                                size={18}
                                className="text-amber-500"
                            />
                            <h3 className="text-sm font-semibold text-card-foreground">
                                Payment Summary
                            </h3>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-sm text-muted-foreground">
                                    Price per night
                                </span>
                                <span className="text-sm font-medium text-card-foreground">
                                    {formatAmount(item.pricePerNight)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <span className="text-sm text-muted-foreground">
                                    Number of nights
                                </span>
                                <span className="text-sm font-medium text-card-foreground">
                                    {nights ?? '—'}
                                </span>
                            </div>

                            <div className="border-t border-border pt-4">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-sm font-medium text-card-foreground">
                                        Total amount
                                    </span>
                                    <span className="text-xl font-bold text-amber-500">
                                        {formatAmount(item.amount)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Special Requests */}
                    <section className="rounded-xl border border-border bg-background p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <FileText
                                size={18}
                                className="text-amber-500"
                            />
                            <h3 className="text-sm font-semibold text-card-foreground">
                                Special Requests
                            </h3>
                        </div>

                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                            {item.specialRequests || 'No special requests.'}
                        </p>
                    </section>
                </div>

                {/* Footer */}
                <div className="flex shrink-0 flex-col gap-3 border-t border-border bg-card px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock3 size={14} />
                        <span>Reservation details</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                        {canConfirmReservation && (
                            <button
                                type="button"
                                onClick={() => {
                                    confirmMutation.reset()
                                    setShowConfirmConfirmation(true)
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
                            >
                                <CheckCircle2 size={16} />
                                Confirm Reservation
                            </button>
                        )}

                        {canCheckIn && (
                            <button
                                type="button"
                                onClick={() => {
                                    checkInMutation.reset()
                                    setShowCheckInConfirmation(true)
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                                <LogIn size={16} />
                                Check-in
                            </button>
                        )}

                        {canMarkNoShow && (
                            <button
                                type="button"
                                onClick={() => {
                                    noShowMutation.reset()
                                    setShowNoShowConfirmation(true)
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-amber-700"
                            >
                                <UserX size={16} />
                                Mark as No-Show
                            </button>
                        )}

                        {canCheckOut && (
                            <button
                                type="button"
                                onClick={() => {
                                    checkOutMutation.reset()
                                    setShowCheckOutConfirmation(true)
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
                            >
                                <LogOut size={16} />
                                Check-out
                            </button>
                        )}

                        {canCancelReservation && (
                            <button
                                type="button"
                                onClick={() => {
                                    cancelMutation.reset()
                                    setShowCancelConfirmation(true)
                                }}
                                className="rounded-lg border border-red-500/30 px-5 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500/10"
                            >
                                Cancel Reservation
                            </button>
                        )}

                        {canEditReservation && (
                            <button
                                type="button"
                                onClick={() => setShowEditReservation(true)}
                                className="rounded-lg bg-[#B08540] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#98713A]"
                            >
                                Edit Reservation
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={() => onClose(false)}
                            className="rounded-lg border border-border px-5 py-2 text-sm font-medium text-card-foreground transition hover:bg-muted"
                        >
                            Close
                        </button>
                    </div>
                </div>

                {showEditReservation && (
                    <EditReservation
                        item={item}
                        onClose={() => setShowEditReservation(false)}
                        onSuccess={() => onClose(false)}
                    />
                )}

                {showCancelConfirmation && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                        <div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="cancel-reservation-title"
                            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
                        >
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/10">
                                    <AlertTriangle
                                        size={22}
                                        className="text-red-500"
                                    />
                                </div>

                                <div>
                                    <h3
                                        id="cancel-reservation-title"
                                        className="text-lg font-semibold text-card-foreground"
                                    >
                                        Cancel Reservation?
                                    </h3>

                                    <p className="text-xs text-muted-foreground">
                                        Reference: {item.reference}
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Are you sure you want to cancel this
                                reservation? This action will change its status
                                to Cancelled.
                            </p>

                            {cancelMutation.isError && (
                                <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-500">
                                    {cancelMutation.error?.response?.data
                                        ?.message ||
                                        cancelMutation.error?.message ||
                                        'Failed to cancel reservation. Please try again.'}
                                </p>
                            )}

                            <div className="mt-7 flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={cancelMutation.isPending}
                                    onClick={() =>
                                        setShowCancelConfirmation(false)
                                    }
                                    className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-card-foreground transition hover:bg-muted disabled:opacity-50"
                                >
                                    Keep Reservation
                                </button>

                                <button
                                    type="button"
                                    disabled={cancelMutation.isPending}
                                    onClick={handleCancelReservation}
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {cancelMutation.isPending
                                        ? 'Cancelling...'
                                        : 'Yes, Cancel'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showConfirmConfirmation && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
                        <div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="confirm-reservation-title"
                            className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                                    <CheckCircle2 size={22} />
                                </div>

                                <h3
                                    id="confirm-reservation-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Confirm Reservation?
                                </h3>
                            </div>

                            <p className="mb-5 text-sm leading-6 text-muted-foreground">
                                Are you sure you want to confirm this
                                reservation? This action will change its status
                                from Pending to Confirmed.
                            </p>

                            {confirmMutation.isError && (
                                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {confirmMutation.error?.response?.data
                                        ?.message ||
                                        confirmMutation.error?.message ||
                                        'Failed to confirm reservation.'}
                                </p>
                            )}

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={confirmMutation.isPending}
                                    onClick={() =>
                                        setShowConfirmConfirmation(false)
                                    }
                                    className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:opacity-50"
                                >
                                    Keep Pending
                                </button>

                                <button
                                    type="button"
                                    disabled={confirmMutation.isPending}
                                    onClick={handleConfirmReservation}
                                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {confirmMutation.isPending
                                        ? 'Confirming...'
                                        : 'Yes, Confirm'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showCheckInConfirmation && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
                        <div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="check-in-title"
                            className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                                    <LogIn size={22} />
                                </div>

                                <h3
                                    id="check-in-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Check-in Guest?
                                </h3>
                            </div>

                            <p className="mb-5 text-sm leading-6 text-muted-foreground">
                                Are you sure you want to check in this guest?
                                The reservation status will change from
                                Confirmed to Checked In.
                            </p>

                            {checkInMutation.isError && (
                                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {checkInMutation.error?.response?.data
                                        ?.message ||
                                        checkInMutation.error?.message ||
                                        'Failed to check in guest.'}
                                </p>
                            )}

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={checkInMutation.isPending}
                                    onClick={() =>
                                        setShowCheckInConfirmation(false)
                                    }
                                    className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    disabled={checkInMutation.isPending}
                                    onClick={handleCheckIn}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {checkInMutation.isPending
                                        ? 'Checking in...'
                                        : 'Yes, Check-in'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showCheckOutConfirmation && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
                        <div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="check-out-title"
                            className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                                    <LogOut size={22} />
                                </div>

                                <h3
                                    id="check-out-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Check-out Guest?
                                </h3>
                            </div>

                            <p className="mb-5 text-sm leading-6 text-muted-foreground">
                                Are you sure you want to check out this guest?
                                The reservation status will change from Checked
                                In to Checked Out.
                            </p>

                            {checkOutMutation.isError && (
                                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {checkOutMutation.error?.response?.data
                                        ?.message ||
                                        checkOutMutation.error?.message ||
                                        'Failed to check out guest.'}
                                </p>
                            )}

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={checkOutMutation.isPending}
                                    onClick={() =>
                                        setShowCheckOutConfirmation(false)
                                    }
                                    className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    disabled={checkOutMutation.isPending}
                                    onClick={handleCheckOut}
                                    className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {checkOutMutation.isPending
                                        ? 'Checking out...'
                                        : 'Yes, Check-out'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showNoShowConfirmation && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
                        <div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="no-show-title"
                            className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                                    <UserX size={22} />
                                </div>

                                <h3
                                    id="no-show-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Mark Reservation as No-Show?
                                </h3>
                            </div>

                            <p className="mb-5 text-sm leading-6 text-muted-foreground">
                                Are you sure the guest did not arrive? This will
                                change the reservation status from Confirmed to
                                No-Show.
                            </p>

                            {noShowMutation.isError && (
                                <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {noShowMutation.error?.response?.data
                                        ?.message ||
                                        noShowMutation.error?.message ||
                                        'Failed to mark reservation as No-Show.'}
                                </p>
                            )}

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={noShowMutation.isPending}
                                    onClick={() =>
                                        setShowNoShowConfirmation(false)
                                    }
                                    className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    disabled={noShowMutation.isPending}
                                    onClick={handleMarkNoShow}
                                    className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {noShowMutation.isPending
                                        ? 'Processing...'
                                        : 'Yes, Mark as No-Show'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ReservationDetails

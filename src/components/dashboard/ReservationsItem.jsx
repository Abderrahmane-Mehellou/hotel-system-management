const STATUS_CONFIG = {
    checked_in: {
        label: 'Checked In',
        text: 'text-emerald-600',
        dot: 'bg-emerald-500',
    },
    confirmed: {
        label: 'Confirmed',
        text: 'text-blue-600',
        dot: 'bg-blue-500',
    },
    pending: {
        label: 'Pending',
        text: 'text-amber-600',
        dot: 'bg-amber-500',
    },
    checked_out: {
        label: 'Checked Out',
        text: 'text-gray-600',
        dot: 'bg-gray-500',
    },
    cancelled: {
        label: 'Cancelled',
        text: 'text-red-600',
        dot: 'bg-red-500',
    },
    no_show: {
        label: 'No Show',
        text: 'text-orange-600',
        dot: 'bg-orange-500',
    },
}

function formatDate(date) {
    if (!date) return '—'

    return new Intl.DateTimeFormat(undefined, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(date))
}

function formatAmount(amount, currency) {
    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount)) return '—'

    try {
        return new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency: currency || 'DZD',
            maximumFractionDigits: 2,
        }).format(numericAmount)
    } catch {
        return `${numericAmount.toLocaleString()} ${currency || 'DZD'}`
    }
}

function ReservationsItem({ item }) {
    const status = STATUS_CONFIG[item.status] || {
        label: item.status || 'Unknown',
        text: 'text-muted-foreground',
        dot: 'bg-gray-400',
    }

    return (
        <div className="flex flex-row items-center h-15 justify-between px-[2%] py-[1%] text-muted-foreground border-b border-border hover:bg-secondary">
            <div className="flex items-center gap-3 flex-2 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-amber-50 text-sm font-medium">
                    {item.initials || '?'}
                </div>

                <p className="text-card-foreground font-medium truncate">
                    {item.guestName || 'Unknown Guest'}
                </p>
            </div>

            <p className="flex-1 text-card-foreground">
                {item.roomNumber || '—'}
                <span className="text-muted-foreground">
                    {' '}
                    · {item.roomTypeName || '—'}
                </span>
            </p>

            <p className="flex-1 text-muted-foreground">
                {formatDate(item.checkIn)}
            </p>

            <p className="flex-1 text-muted-foreground">
                {formatDate(item.checkOut)}
            </p>

            <div className="flex-1">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium w-fit bg-secondary ${status.text}`}
                >
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                    />
                    {status.label}
                </span>
            </div>

            <p className="flex-1 text-right text-card-foreground font-medium">
                {formatAmount(item.amount, item.currency)}
            </p>
        </div>
    )
}

export default ReservationsItem

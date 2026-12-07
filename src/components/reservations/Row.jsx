import { Edit, Eye, MoreHorizontal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const STATUS_STYLES = {
    'Checked In': {
        pill: 'bg-white text-emerald-600',
        dot: 'bg-emerald-500',
    },
    Confirmed: {
        pill: 'bg-white text-blue-600',
        dot: 'bg-blue-500',
    },
    Pending: {
        pill: 'bg-white text-amber-600',
        dot: 'bg-amber-500',
    },
    'Checked Out': {
        pill: 'bg-muted text-muted-foreground',
        dot: 'bg-slate-400',
    },
    Cancelled: {
        pill: 'bg-white text-red-600',
        dot: 'bg-red-500',
    },
    'No Show': {
        pill: 'bg-white text-amber-600',
        dot: 'bg-amber-500',
    },
}

const PAYMENT_STYLES = {
    Paid: 'bg-emerald-500/15 text-emerald-500',
    Unpaid: 'bg-amber-500/15 text-amber-500',
    'Partially Paid': 'bg-amber-500/15 text-amber-500',
    Refunded: 'bg-slate-500/15 text-slate-400',
}

function formatDate(value) {
    if (!value) return '—'

    return new Date(value).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    })
}

function formatAmount(amount, currency) {
    return new Intl.NumberFormat('en', {
        style: 'currency',
        currency: currency || 'DZD',
        maximumFractionDigits: 2,
    }).format(amount ?? 0)
}

function Row({ item, onView, onEdit }) {
    const status = STATUS_STYLES[item.status] ?? STATUS_STYLES['Checked Out']
    const payment = PAYMENT_STYLES[item.paymentStatus] ?? PAYMENT_STYLES.Pending
    const [showPanel, setShowPanel] = useState(false)
    const menuRef = useRef(null)

    useEffect(() => {
        if (!showPanel) return

        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setShowPanel(false)
            }
        }
        const handleEscape = (e) => {
            if (e.key === 'Escape') setShowPanel(false)
        }

        document.addEventListener('mousedown', handleClickOutside)
        document.addEventListener('keydown', handleEscape)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('keydown', handleEscape)
        }
    }, [showPanel])

    return (
        <div className="flex flex-row items-center gap-5 w-full border-b border-border p-5 text-sm hover:bg-muted/40">
            <p className="flex-[3] font-mono text-xs text-muted-foreground">
                {item.reference}
            </p>

            <div className="flex flex-[3] items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-medium text-amber-50">
                    {item.initials}
                </div>
                <span className="font-medium text-card-foreground">
                    {item.name}
                </span>
            </div>

            <div className="flex-[2]">
                <div className="text-card-foreground">Room {item.room}</div>
                <div className="text-xs text-muted-foreground">
                    {item.roomType}
                </div>
            </div>

            <p className="flex-[2] text-muted-foreground">
                {formatDate(item.checkIn)}
            </p>

            <p className="flex-[2] text-muted-foreground">
                {formatDate(item.checkOut)}
            </p>
            <p className="flex-1 text-muted-foreground">{item.guests}</p>

            <div className="flex-[2]">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${status.pill}`}
                >
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                    />
                    {item.status}
                </span>
            </div>

            <div className="flex-2">
                <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${payment}`}
                >
                    {item.paymentStatus}
                </span>
            </div>

            <p className="flex-1 text-right font-medium text-card-foreground">
                {formatAmount(item.amount, item.currency)}
            </p>

            <div
                className="relative flex flex-1 justify-end"
                ref={menuRef}
            >
                <button
                    type="button"
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                    aria-label={`More actions for ${item.name}`}
                    aria-haspopup="menu"
                    aria-expanded={showPanel}
                    onClick={() => setShowPanel((prev) => !prev)}
                >
                    <MoreHorizontal className="h-4 w-4" />
                </button>

                {showPanel && (
                    <div
                        role="menu"
                        className="absolute right-0 top-full z-20 mt-2 flex w-36 flex-col overflow-hidden rounded-xl border border-border bg-muted shadow-lg"
                    >
                        <button
                            type="button"
                            role="menuitem"
                            className="flex flex-row items-center gap-3 border-b border-border p-3 text-left text-card-foreground hover:bg-muted cursor-pointer"
                            onClick={() => {
                                onView?.(item)
                                setShowPanel(false)
                            }}
                        >
                            <Eye className="h-4 w-4" /> View
                        </button>
                        <button
                            type="button"
                            role="menuitem"
                            className="flex flex-row items-center gap-3 p-3 text-left text-card-foreground hover:bg-muted cursor-pointer"
                            onClick={() => {
                                onEdit?.(item)
                                setShowPanel(false)
                            }}
                        >
                            <Edit className="h-4 w-4" /> Edit
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Row

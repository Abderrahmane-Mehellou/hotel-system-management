import { useEffect, useRef } from 'react'

function ReservationDetails({ item, onClose }) {
    const panelRef = useRef(null)
    const isCheckedIn = item.status === 'Checked In'
    const statusStyles = isCheckedIn
        ? 'bg-white text-emerald-600'
        : 'bg-white text-blue-600'
    const dotStyles = isCheckedIn ? 'bg-emerald-500' : 'bg-blue-500'

    const checkIn = new Date(item.checkIn)
    const checkOut = new Date(item.checkOut)
    const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24))
    const perNight = Math.round(item.amount / nights)

    const formatDate = (date) =>
        date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    useEffect(() => {
        const handler = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                onClose(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [onClose])

    return (
        <div
            className="absolute inset-s-[40%] top-[25%] w-full max-w-sm rounded-2xl border border-border bg-card p-6 backdrop-blur-2xl"
            ref={panelRef}
        >
            {/* Guest identity */}
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-600 text-sm font-medium text-amber-50">
                        {item.initials}
                    </div>
                    <div>
                        <div className="font-semibold text-card-foreground">
                            {item.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Room {item.room}
                            {item.roomType && <span> · {item.roomType}</span>}
                        </div>
                    </div>
                </div>
                <span
                    className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusStyles}`}
                >
                    <span className={`h-1.5 w-1.5 rounded-full ${dotStyles}`} />
                    {item.status}
                </span>
            </div>

            {/* Stay itinerary */}
            <div className="mt-6">
                <div className="flex items-center justify-between text-sm font-medium text-card-foreground">
                    <span>{formatDate(checkIn)}</span>
                    <span>{formatDate(checkOut)}</span>
                </div>
                <div className="relative my-2 h-px bg-border">
                    <span className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-600" />
                    <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-600" />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Check-in</span>
                    <span>
                        {nights} {nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span>Check-out</span>
                </div>
            </div>

            {/* Amount */}
            <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
                <span className="text-sm text-muted-foreground">Total</span>
                <div className="text-right">
                    <div className="text-lg font-semibold text-card-foreground">
                        ${item.amount.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        ${perNight} / night
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReservationDetails

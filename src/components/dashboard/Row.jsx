function Row({ item, variant = 'arrival' }) {
    const isArrival = variant === 'arrival'

    const avatarStyles = isArrival
        ? 'bg-primary text-amber-50'
        : 'bg-secondary-foreground text-slate-100'

    const statusStyles = isArrival
        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
        : 'bg-slate-500/10 text-slate-600 dark:text-slate-400'

    const dotStyles = isArrival ? 'bg-emerald-500' : 'bg-slate-400'

    const statusLabel = isArrival ? 'Arriving' : 'Departing'

    return (
        <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3">
                <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-medium ${avatarStyles}`}
                >
                    {item.initials}
                </div>

                <div>
                    <div className="text-sm font-medium text-card-foreground">
                        {item.guestName}
                    </div>

                    <div className="text-xs text-muted-foreground">
                        Room {item.roomNumber}
                    </div>
                </div>
            </div>

            <span
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusStyles}`}
            >
                <span className={`h-1.5 w-1.5 rounded-full ${dotStyles}`} />
                {statusLabel}
            </span>
        </div>
    )
}

export default Row

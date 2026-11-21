// ReservationsItem.jsx
function ReservationsItem({ item }) {
    const isCheckedIn = item.status === 'Checked In'

    const statusStyles = isCheckedIn
        ? 'bg-white text-emerald-600'
        : 'bg-white text-blue-600'

    const dotStyles = isCheckedIn ? 'bg-emerald-500' : 'bg-blue-500'

    return (
        <div className="flex flex-row items-center h-15 justify-between px-[2%] py-[1%] text-muted-foreground border-b border-border hover:bg-secondary">
            <div className="flex items-center gap-3 flex-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-amber-50 text-sm font-medium">
                    {item.initials}
                </div>
                <p className="text-card-foreground font-medium">{item.name}</p>
            </div>

            <p className="flex-1 text-card-foreground">
                {item.room}
                <span className="text-muted-foreground">
                    {' '}
                    · {item.roomType}
                </span>
            </p>

            <p className="flex-1 text-muted-foreground">{item.checkIn}</p>
            <p className="flex-1 text-muted-foreground">{item.checkOut}</p>

            <div className="flex-1">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium w-fit ${statusStyles}`}
                >
                    <span className={`h-1.5 w-1.5 rounded-full ${dotStyles}`} />
                    {item.status}
                </span>
            </div>

            <p className="flex-1 text-right text-card-foreground font-medium">
                ${item.amount.toLocaleString()}
            </p>
        </div>
    )
}

export default ReservationsItem

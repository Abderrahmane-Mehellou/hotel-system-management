const statusStyles = {
    confirmed: 'bg-blue-500 text-white',
    checked_in: 'bg-emerald-500 text-white',
    pending: 'bg-amber-500 text-white',
    checked_out: 'bg-slate-500 text-white',
    cancelled: 'bg-red-500 text-white',
    no_show: 'bg-purple-500 text-white',
}

function getDateOffset(value, year, month) {
    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return null

    const target = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())

    const firstDay = Date.UTC(year, month, 1)

    return Math.round((target - firstDay) / 86400000)
}

function CalendarGrid({
    rooms = [],
    reservations = [],
    currentDate,
    onReservationClick,
}) {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const days = Array.from({ length: daysInMonth }, (_, index) => index + 1)

    function getRoomReservations(room) {
        return reservations
            .filter((reservation) => {
                const reservationRoomId =
                    reservation.room?._id ?? reservation.room

                return String(reservationRoomId) === String(room._id)
            })
            .map((reservation) => {
                const startOffset = getDateOffset(
                    reservation.checkIn,
                    year,
                    month
                )

                const endOffset = getDateOffset(
                    reservation.checkOut,
                    year,
                    month
                )

                if (startOffset === null || endOffset === null) {
                    return null
                }

                const startDay = Math.max(0, startOffset)
                const endDay = Math.min(daysInMonth, endOffset)

                if (endDay <= startDay) return null

                const guest = reservation.guest

                const guestName = guest
                    ? `${guest.firstName ?? ''} ${guest.lastName ?? ''}`.trim()
                    : 'Guest'

                return {
                    ...reservation,
                    guestName,
                    startDay,
                    endDay,
                }
            })
            .filter(Boolean)
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="overflow-x-auto">
                <div className="min-w-275">
                    {/* Days header */}
                    <div
                        className="grid border-b border-border"
                        style={{
                            gridTemplateColumns: `140px repeat(${daysInMonth}, minmax(38px, 1fr))`,
                        }}
                    >
                        <div className="sticky left-0 z-20 flex items-center border-r border-border bg-card px-4 py-4">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Rooms
                            </span>
                        </div>

                        {days.map((day) => {
                            const date = new Date(year, month, day)

                            const isToday =
                                date.toDateString() ===
                                new Date().toDateString()

                            return (
                                <div
                                    key={day}
                                    className="flex flex-col items-center justify-center gap-1 border-r border-border/60 py-3"
                                >
                                    <span className="text-[10px] text-muted-foreground">
                                        {date.toLocaleDateString('en-US', {
                                            weekday: 'short',
                                        })}
                                    </span>

                                    <span
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                                            isToday
                                                ? 'bg-primary text-primary-foreground'
                                                : 'text-foreground'
                                        }`}
                                    >
                                        {day}
                                    </span>
                                </div>
                            )
                        })}
                    </div>

                    {/* Room rows */}
                    {rooms.length > 0 ? (
                        rooms.map((room) => {
                            const roomReservations = getRoomReservations(room)

                            return (
                                <div
                                    key={room._id}
                                    className="relative grid min-h-16 border-b border-border/60 last:border-b-0"
                                    style={{
                                        gridTemplateColumns: `140px repeat(${daysInMonth}, minmax(38px, 1fr))`,
                                    }}
                                >
                                    <div className="sticky left-0 z-10 flex min-h-16 flex-col justify-center border-r border-border bg-card px-4">
                                        <span className="text-sm font-semibold text-foreground">
                                            Room {room.roomNumber}
                                        </span>

                                        <span className="text-[10px] text-muted-foreground">
                                            {room.roomType?.name ?? 'Standard'}
                                        </span>
                                    </div>

                                    {days.map((day) => (
                                        <div
                                            key={day}
                                            className="min-h-16 border-r border-border/40 last:border-r-0"
                                        />
                                    ))}

                                    {/* Reservation bars overlay */}
                                    <div
                                        className="pointer-events-none absolute inset-0 grid items-center"
                                        style={{
                                            gridTemplateColumns: `140px repeat(${daysInMonth}, minmax(38px, 1fr))`,
                                        }}
                                    >
                                        {roomReservations.map((reservation) => {
                                            const status =
                                                reservation.status ?? 'pending'

                                            return (
                                                <div
                                                    key={reservation._id}
                                                    title={`${reservation.guestName} | ${status.replace('_', ' ')}`}
                                                    onClick={() =>
                                                        onReservationClick?.(
                                                            reservation
                                                        )
                                                    }
                                                    className={`pointer-events-auto z-10 mx-0.5 flex h-7 min-w-0 cursor-pointer items-center overflow-hidden rounded-md px-2 text-[10px] font-semibold shadow-sm ${statusStyles[status] ?? 'bg-gray-500 text-white'}`}
                                                    style={{
                                                        gridColumn: `${reservation.startDay + 2} / ${reservation.endDay + 2}`,
                                                    }}
                                                >
                                                    <span className="truncate">
                                                        {reservation.guestName}
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                        })
                    ) : (
                        <div className="p-10 text-center text-sm text-muted-foreground">
                            No rooms found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CalendarGrid

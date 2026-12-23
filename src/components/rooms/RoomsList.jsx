import { ImageOff } from 'lucide-react'

const STATUS_STYLES = {
    ready: 'bg-emerald-500/10 text-emerald-500',
    maintenance: 'bg-red-500/10 text-red-500',
    out_of_service: 'bg-gray-500/10 text-gray-400',
}

const STATUS_LABELS = {
    ready: 'Ready',
    maintenance: 'Maintenance',
    out_of_service: 'Out of Service',
}

const HOUSEKEEPING_LABELS = {
    clean: 'Clean',
    dirty: 'Dirty',
    cleaning: 'Cleaning',
    inspected: 'Inspected',
}

function parseDecimal(value) {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value)
    if (value?.$numberDecimal) return Number(value.$numberDecimal)

    return 0
}

function RoomsList({ rooms = [], onRoomClick }) {
    if (rooms.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                No rooms found.
            </div>
        )
    }

    return (
        <div className="w-full overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[760px] text-left">
                <thead className="border-b border-border bg-secondary/40">
                    <tr className="text-xs text-muted-foreground">
                        <th className="px-4 py-3 font-semibold">Room</th>
                        <th className="px-4 py-3 font-semibold">Room Type</th>
                        <th className="px-4 py-3 font-semibold">Floor</th>
                        <th className="px-4 py-3 font-semibold">
                            Price / Night
                        </th>
                        <th className="px-4 py-3 font-semibold">Room Status</th>
                        <th className="px-4 py-3 font-semibold">
                            Housekeeping
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-border">
                    {rooms.map((room) => {
                        const price = parseDecimal(room.roomType?.basePrice)

                        const currency = room.roomType?.currency ?? 'DZD'

                        return (
                            <tr
                                key={room._id}
                                className="text-sm transition hover:bg-secondary/30 focus:bg-secondary/30 focus:outline-none cursor-pointer"
                                onClick={() => onRoomClick?.(room)}
                            >
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary">
                                            {room.images?.[0]?.url ? (
                                                <img
                                                    src={room.images[0].url}
                                                    alt={`Room ${room.roomNumber}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <ImageOff
                                                    size={16}
                                                    className="text-muted-foreground"
                                                />
                                            )}
                                        </div>

                                        <span className="font-semibold text-foreground">
                                            {room.roomNumber}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-4 py-3 text-foreground">
                                    {room.roomType?.name ?? '—'}
                                </td>

                                <td className="px-4 py-3 text-muted-foreground">
                                    {room.floor ?? '—'}
                                </td>

                                <td className="px-4 py-3 font-medium text-foreground">
                                    {new Intl.NumberFormat('en-US', {
                                        maximumFractionDigits: 0,
                                    }).format(price)}{' '}
                                    {currency}
                                </td>

                                <td className="px-4 py-3">
                                    <span
                                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                                            STATUS_STYLES[
                                                room.operationalStatus
                                            ] ?? STATUS_STYLES.out_of_service
                                        }`}
                                    >
                                        {STATUS_LABELS[
                                            room.operationalStatus
                                        ] ?? 'Unknown'}
                                    </span>
                                </td>

                                <td className="px-4 py-3 text-muted-foreground">
                                    {HOUSEKEEPING_LABELS[
                                        room.housekeepingStatus
                                    ] ?? 'Unknown'}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default RoomsList

import { BedDouble, Users, Wifi, ImageOff } from 'lucide-react'

function parseDecimal(value) {
    if (typeof value === 'number') return value

    if (typeof value === 'string') return Number(value)

    if (value?.$numberDecimal) {
        return Number(value.$numberDecimal)
    }

    return 0
}

function formatPrice(value, currency = 'DZD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(parseDecimal(value))
}

const OPERATIONAL_STATUS = {
    ready: {
        label: 'Ready',
        className: 'bg-emerald-500/15 text-emerald-500',
    },
    maintenance: {
        label: 'Maintenance',
        className: 'bg-red-500/15 text-red-500',
    },
    out_of_service: {
        label: 'Out of Service',
        className: 'bg-gray-500/15 text-gray-400',
    },
}

const HOUSEKEEPING_STATUS = {
    clean: 'Clean',
    dirty: 'Dirty',
    cleaning: 'Cleaning',
    inspected: 'Inspected',
}

function RoomCard({ room, onClick }) {
    const image = room.images?.[0]?.url
    const status =
        OPERATIONAL_STATUS[room.operationalStatus] ??
        OPERATIONAL_STATUS.out_of_service

    const adults = room.roomType?.capacity?.adults ?? 0
    const children = room.roomType?.capacity?.children ?? 0
    const totalGuests = adults + children

    return (
        <article
            onClick={() => onClick?.(room)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onClick?.(room)
                }
            }}
            className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition duration-200 hover:border-primary/40 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
            {/* Image */}
            <div className="relative h-44 overflow-hidden bg-secondary">
                {image ? (
                    <img
                        src={image}
                        alt={`Room ${room.roomNumber}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                        <ImageOff
                            size={32}
                            strokeWidth={1.3}
                        />
                        <span className="text-xs">No room image</span>
                    </div>
                )}

                <span
                    className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-semibold ${status.className}`}
                >
                    {status.label}
                </span>

                <div className="absolute bottom-3 left-3">
                    <h3 className="text-sm font-bold text-white drop-shadow-md">
                        Room {room.roomNumber}
                    </h3>
                </div>
            </div>

            {/* Details */}
            <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h4 className="truncate text-sm font-semibold text-foreground">
                            {room.roomType?.name ?? 'Unknown room type'}
                        </h4>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Floor {room.floor ?? '—'} · {totalGuests} guests
                        </p>
                    </div>

                    <div className="shrink-0 text-right">
                        <p className="text-base font-bold text-primary">
                            {formatPrice(
                                room.roomType?.basePrice,
                                room.roomType?.currency
                            )}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                            /night
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <BedDouble size={15} />
                        <span className="text-xs">
                            {HOUSEKEEPING_STATUS[room.housekeepingStatus] ??
                                'Unknown'}
                        </span>
                    </div>

                    <div className="flex items-center gap-1 text-muted-foreground">
                        <Users size={14} />
                        <span className="text-xs">{adults} Adults</span>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default RoomCard

import { BedDouble, RefreshCw, Wrench } from 'lucide-react'

const statusStyles = {
    dirty: 'bg-red-500/10 text-red-500',
    cleaning: 'bg-amber-500/10 text-amber-500',
    clean: 'bg-blue-500/10 text-blue-500',
    inspected: 'bg-emerald-500/10 text-emerald-500',
}

const statusLabels = {
    dirty: 'Dirty',
    cleaning: 'Cleaning',
    clean: 'Clean',
    inspected: 'Inspected',
}

function HousekeepingRoomCard({ room, onUpdateStatus, isUpdating }) {
    const isMaintenance = room.operationalStatus === 'maintenance'

    const status = isMaintenance ? 'maintenance' : room.housekeepingStatus

    return (
        <article className="rounded-xl border border-border bg-card p-3 transition hover:border-primary/50">
            {/* Room Information */}
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <h3 className="font-semibold text-foreground">
                        Room {room.roomNumber}
                    </h3>

                    <p className="mt-1 truncate text-xs text-muted-foreground">
                        {room.roomType?.name || 'Room'}
                    </p>
                </div>

                <span
                    className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${
                        isMaintenance
                            ? 'bg-purple-500/10 text-purple-500'
                            : statusStyles[status] ||
                              'bg-secondary text-muted-foreground'
                    }`}
                >
                    {isMaintenance
                        ? 'Maintenance'
                        : statusLabels[status] || status}
                </span>
            </div>

            {/* Room Details */}
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <BedDouble size={14} />
                <span>
                    {room.floor !== undefined
                        ? `Floor ${room.floor}`
                        : 'Floor not specified'}
                </span>
            </div>

            {/* Update Action */}
            <div className="mt-4 border-t border-border pt-3">
                <button
                    type="button"
                    onClick={() => onUpdateStatus(room)}
                    disabled={
                        isUpdating ||
                        isMaintenance ||
                        room?.operationalStatus === 'out_of_service'
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                    {isMaintenance ||
                    room?.operationalStatus === 'out_of_service' ? (
                        <>
                            <Wrench size={14} />
                            Under Maintenance
                        </>
                    ) : (
                        <>
                            <RefreshCw size={14} />
                            Update Status
                        </>
                    )}
                </button>
            </div>
        </article>
    )
}

export default HousekeepingRoomCard

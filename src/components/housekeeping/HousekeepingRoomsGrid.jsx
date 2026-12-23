import { AlertTriangle, RefreshCw, Sparkles, Check, Wrench } from 'lucide-react'

import HousekeepingRoomCard from './HousekeepingRoomCard'

const columns = [
    {
        key: 'dirty',
        title: 'Dirty',
        icon: AlertTriangle,
        color: 'text-red-500',
        background: 'bg-red-500/10',
        filter: (room) =>
            room.housekeepingStatus === 'dirty' &&
            room.operationalStatus === 'ready',
    },
    {
        key: 'cleaning',
        title: 'Cleaning',
        icon: RefreshCw,
        color: 'text-amber-500',
        background: 'bg-amber-500/10',
        filter: (room) => room.housekeepingStatus === 'cleaning',
    },
    {
        key: 'clean',
        title: 'Clean',
        icon: Sparkles,
        color: 'text-blue-500',
        background: 'bg-blue-500/10',
        filter: (room) =>
            room.housekeepingStatus === 'clean' &&
            room.operationalStatus !== 'maintenance',
    },
    {
        key: 'inspected',
        title: 'Inspected',
        icon: Check,
        color: 'text-emerald-500',
        background: 'bg-emerald-500/10',
        filter: (room) => room.housekeepingStatus === 'inspected',
    },
    {
        key: 'maintenance',
        title: 'Maintenance',
        icon: Wrench,
        color: 'text-purple-500',
        background: 'bg-purple-500/10',
        filter: (room) =>
            room.operationalStatus === 'maintenance' ||
            room.operationalStatus === 'out_of_service',
    },
]

function HousekeepingRoomsGrid({ rooms = [], onUpdateStatus, isUpdating }) {
    return (
        <div className="overflow-x-auto pb-4">
            <div className="grid min-w-[1150px] grid-cols-5 gap-4">
                {columns.map((column) => {
                    const Icon = column.icon
                    const columnRooms = rooms.filter(column.filter)

                    return (
                        <section
                            key={column.key}
                            className="flex min-h-[400px] flex-col gap-3 rounded-xl border border-border bg-background p-3"
                        >
                            {/* Column Header */}
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <div className="flex items-center gap-2">
                                    <div
                                        className={`rounded-md p-1.5 ${column.background} ${column.color}`}
                                    >
                                        <Icon size={17} />
                                    </div>

                                    <h3 className="text-sm font-semibold text-foreground">
                                        {column.title}
                                    </h3>
                                </div>

                                <span
                                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${column.background} ${column.color}`}
                                >
                                    {columnRooms.length}
                                </span>
                            </div>

                            {/* Room Cards */}
                            <div className="flex flex-col gap-3">
                                {columnRooms.length > 0 ? (
                                    columnRooms.map((room) => (
                                        <HousekeepingRoomCard
                                            key={room._id}
                                            room={room}
                                            onUpdateStatus={onUpdateStatus}
                                            isUpdating={isUpdating}
                                        />
                                    ))
                                ) : (
                                    <p className="py-8 text-center text-xs text-muted-foreground">
                                        No rooms
                                    </p>
                                )}
                            </div>
                        </section>
                    )
                })}
            </div>
        </div>
    )
}

export default HousekeepingRoomsGrid

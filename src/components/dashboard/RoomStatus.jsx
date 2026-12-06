import { BedDouble, PlusCircle } from 'lucide-react'

const STATUS_CONFIG = {
    available: {
        label: 'Available',
        dot: 'bg-emerald-500',
        bar: 'bg-emerald-500',
    },
    occupied: {
        label: 'Occupied',
        dot: 'bg-blue-500',
        bar: 'bg-blue-500',
    },
    maintenance: {
        label: 'Maintenance',
        dot: 'bg-red-500',
        bar: 'bg-red-500',
    },
    outOfService: {
        label: 'Out of Service',
        dot: 'bg-gray-500',
        bar: 'bg-gray-500',
    },
}

function RoomStatus({ data }) {
    const rooms = data?.rooms ?? {}
    const total = Number(rooms.total ?? 0)

    if (total === 0) {
        return (
            <div className="col-span-1 rounded-xl border border-border bg-card p-6">
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-base font-semibold text-foreground">
                        Room Status
                    </h3>

                    <span className="text-sm text-muted-foreground">
                        0 rooms total
                    </span>
                </div>

                <div className="flex flex-col items-center justify-center text-center py-8">
                    <div className="flex items-center justify-center h-14 w-14 rounded-full bg-muted mb-4">
                        <BedDouble className="h-7 w-7 text-muted-foreground" />
                    </div>

                    <h4 className="text-sm font-semibold text-foreground mb-2">
                        No rooms added yet
                    </h4>

                    <p className="text-sm text-muted-foreground max-w-[230px] leading-relaxed">
                        This hotel doesn't have any rooms yet. Add rooms to
                        start managing their availability and occupancy.
                    </p>

                    <div className="flex items-center gap-2 mt-4 text-sm font-medium text-primary">
                        <PlusCircle className="h-4 w-4" />
                        <span>Start by adding rooms</span>
                    </div>
                </div>
            </div>
        )
    }

    const counts = Object.entries(STATUS_CONFIG).map(([key, config]) => ({
        key,
        ...config,
        count: Number(rooms[key] ?? 0),
    }))

    return (
        <div className="col-span-1 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-semibold text-foreground">
                    Room Status
                </h3>

                <span className="text-sm text-muted-foreground">
                    {total} rooms total
                </span>
            </div>

            <div className="space-y-4 mb-6">
                {counts.map(({ key, label, dot, bar, count }) => {
                    const percentage = total > 0 ? (count / total) * 100 : 0

                    return (
                        <div
                            key={key}
                            className="flex items-center gap-3"
                        >
                            <span
                                className={`h-2 w-2 rounded-full shrink-0 ${dot}`}
                            />

                            <span className="text-sm text-foreground w-28 shrink-0">
                                {label}
                            </span>

                            <span className="text-sm font-medium text-foreground w-6 text-right shrink-0">
                                {count}
                            </span>

                            <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${bar}`}
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                        Rooms being cleaned
                    </span>

                    <span className="text-sm font-semibold text-foreground">
                        {data?.housekeeping?.cleaning ?? 0}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default RoomStatus

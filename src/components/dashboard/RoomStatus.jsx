const STATUS_CONFIG = {
    available: {
        label: 'Available',
        dot: 'bg-emerald-500',
        bar: 'bg-emerald-500',
        chip: 'bg-emerald-50 text-emerald-600',
    },
    occupied: {
        label: 'Occupied',
        dot: 'bg-blue-500',
        bar: 'bg-blue-500',
        chip: 'bg-blue-50 text-blue-600',
    },
    cleaning: {
        label: 'Cleaning',
        dot: 'bg-amber-500',
        bar: 'bg-amber-500',
        chip: 'bg-amber-50 text-amber-600',
    },
    maintenance: {
        label: 'Maintenance',
        dot: 'bg-red-500',
        bar: 'bg-red-500',
        chip: 'bg-red-50 text-red-600',
    },
    reserved: {
        label: 'Reserved',
        dot: 'bg-purple-500',
        bar: 'bg-purple-500',
        chip: 'bg-purple-50 text-purple-600',
    },
}

const ROOMS = [
    { number: '101', status: 'available' },
    { number: '102', status: 'occupied' },
    { number: '103', status: 'cleaning' },
    { number: '104', status: 'reserved' },
    { number: '105', status: 'available' },
    { number: '106', status: 'occupied' },
    { number: '201', status: 'maintenance' },
    { number: '202', status: 'available' },
    { number: '203', status: 'occupied' },
    { number: '204', status: 'available' },
    { number: '205', status: 'reserved' },
    { number: '206', status: 'occupied' },
    { number: '301', status: 'occupied' },
    { number: '302', status: 'cleaning' },
    { number: '303', status: 'available' },
    { number: '304', status: 'reserved' },
]

function RoomStatus() {
    const total = ROOMS.length
    const counts = Object.keys(STATUS_CONFIG).map((key) => ({
        key,
        ...STATUS_CONFIG[key],
        count: ROOMS.filter((r) => r.status === key).length,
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

            <div className="space-y-3 mb-6">
                {counts.map(({ key, label, dot, bar, count }) => (
                    <div
                        key={key}
                        className="flex items-center gap-3"
                    >
                        <span
                            className={`h-2 w-2 rounded-full shrink-0 ${dot}`}
                        />
                        <span className="text-sm text-foreground w-24 shrink-0">
                            {label}
                        </span>
                        <span className="text-sm font-medium text-foreground w-4 text-right shrink-0">
                            {count}
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                                className={`h-full rounded-full ${bar}`}
                                style={{ width: `${(count / total) * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-4 gap-2">
                {ROOMS.map(({ number, status }) => (
                    <div
                        key={number}
                        className={`rounded-lg py-2 text-center text-sm font-medium cursor-pointer ${STATUS_CONFIG[status].chip}`}
                    >
                        {number}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RoomStatus

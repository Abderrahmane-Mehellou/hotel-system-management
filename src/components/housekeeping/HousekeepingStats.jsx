import { AlertTriangle, RefreshCw, Sparkles, Check, Wrench } from 'lucide-react'

const statConfig = [
    {
        key: 'dirty',
        title: 'Dirty',
        icon: AlertTriangle,
        color: 'text-red-500',
        background: 'bg-red-500/10',
    },
    {
        key: 'cleaning',
        title: 'Cleaning',
        icon: RefreshCw,
        color: 'text-amber-500',
        background: 'bg-amber-500/10',
    },
    {
        key: 'clean',
        title: 'Clean',
        icon: Sparkles,
        color: 'text-blue-500',
        background: 'bg-blue-500/10',
    },
    {
        key: 'inspected',
        title: 'Inspected',
        icon: Check,
        color: 'text-emerald-500',
        background: 'bg-emerald-500/10',
    },
    {
        key: 'maintenance',
        title: 'Maintenance',
        icon: Wrench,
        color: 'text-purple-500',
        background: 'bg-purple-500/10',
    },
]

function HousekeepingStats({ rooms = [] }) {
    const stats = {
        dirty: rooms.filter((room) => room.housekeepingStatus === 'dirty')
            .length,

        cleaning: rooms.filter((room) => room.housekeepingStatus === 'cleaning')
            .length,

        clean: rooms.filter(
            (room) =>
                room.housekeepingStatus === 'clean' &&
                room.operationalStatus !== 'maintenance'
        ).length,

        inspected: rooms.filter(
            (room) => room.housekeepingStatus === 'inspected'
        ).length,

        maintenance: rooms.filter(
            (room) => room.operationalStatus === 'maintenance'
        ).length,
    }

    return (
        <div className="grid grid-cols-2 gap-3 px-[2.2%] sm:grid-cols-3 lg:grid-cols-5">
            {statConfig.map((stat) => {
                const Icon = stat.icon

                return (
                    <div
                        key={stat.key}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                    >
                        <div
                            className={`rounded-lg p-2.5 ${stat.background} ${stat.color}`}
                        >
                            <Icon size={19} />
                        </div>

                        <div>
                            <p className="text-xl font-bold text-foreground">
                                {stats[stat.key]}
                            </p>

                            <p className="text-xs text-muted-foreground">
                                {stat.title}
                            </p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default HousekeepingStats

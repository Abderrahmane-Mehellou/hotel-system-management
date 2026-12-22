const FILTERS = [
    {
        value: 'all',
        label: 'All',
    },
    {
        value: 'ready',
        label: 'Ready',
        color: 'bg-emerald-500',
    },
    {
        value: 'maintenance',
        label: 'Maintenance',
        color: 'bg-red-500',
    },
    {
        value: 'out_of_service',
        label: 'Out of Service',
        color: 'bg-gray-500',
    },
]

function RoomStatusFilters({
    selectedStatus = 'all',
    counts = {},
    onStatusChange,
}) {
    return (
        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1">
            {FILTERS.map((filter) => {
                const isActive = selectedStatus === filter.value

                const count =
                    filter.value === 'all'
                        ? (counts.all ?? 0)
                        : (counts[filter.value] ?? 0)

                return (
                    <button
                        key={filter.value}
                        type="button"
                        onClick={() => onStatusChange?.(filter.value)}
                        aria-pressed={isActive}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                            isActive
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                        }`}
                    >
                        {filter.color && (
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${filter.color}`}
                            />
                        )}

                        {filter.label}

                        <span
                            className={isActive ? 'opacity-80' : 'opacity-60'}
                        >
                            ({count})
                        </span>
                    </button>
                )
            })}
        </div>
    )
}

export default RoomStatusFilters

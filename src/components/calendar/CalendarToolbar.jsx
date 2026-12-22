import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'

function CalendarToolbar({
    currentDate,
    onPreviousMonth,
    onNextMonth,
    onToday,
    floors = [],
    selectedFloor = 'all',
    onFloorChange,
    hasUnassignedRooms = false,
}) {
    const monthYear = new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric',
    }).format(currentDate)

    const floorOptions = [
        { value: 'all', label: 'All Floors' },
        ...floors.map((floor) => ({
            value: floor,
            label: floor === 0 ? 'Ground' : `Floor ${floor}`,
        })),
        ...(hasUnassignedRooms
            ? [{ value: 'unassigned', label: 'Unassigned' }]
            : []),
    ]

    return (
        <div className="w-full overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex min-w-max items-center gap-4 px-4 py-3">
                {/* Month */}
                <div className="flex shrink-0 items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <CalendarDays size={20} />
                    </div>

                    <h2 className="whitespace-nowrap font-serif text-lg font-bold text-foreground">
                        {monthYear}
                    </h2>
                </div>

                <div className="h-8 w-px shrink-0 bg-border" />

                {/* Floor selector */}
                <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Floor
                    </span>

                    <div className="flex items-center gap-1.5 overflow-x-auto">
                        {floorOptions.map((floor) => {
                            const isActive = selectedFloor === floor.value

                            return (
                                <button
                                    key={String(floor.value)}
                                    type="button"
                                    onClick={() => onFloorChange?.(floor.value)}
                                    aria-pressed={isActive}
                                    className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium transition ${
                                        isActive
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                                    }`}
                                >
                                    {floor.label}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex shrink-0 items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
                    <button
                        type="button"
                        onClick={onPreviousMonth}
                        aria-label="Previous month"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground shadow-sm transition hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={onToday}
                        className="h-9 rounded-lg border border-border bg-background px-4 text-xs font-semibold text-foreground shadow-sm transition hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95"
                    >
                        Today
                    </button>

                    <button
                        type="button"
                        onClick={onNextMonth}
                        aria-label="Next month"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground shadow-sm transition hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CalendarToolbar

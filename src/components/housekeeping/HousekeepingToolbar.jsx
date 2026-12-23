import { Search, SlidersHorizontal } from 'lucide-react'

const filters = [
    { label: 'All Rooms', value: 'all' },
    { label: 'Dirty', value: 'dirty' },
    { label: 'Cleaning', value: 'cleaning' },
    { label: 'Clean', value: 'clean' },
    { label: 'Inspected', value: 'inspected' },
    { label: 'Maintenance', value: 'maintenance' },
]

function HousekeepingToolbar({
    search,
    onSearchChange,
    activeFilter,
    onFilterChange,
}) {
    return (
        <div className="flex justify-between flex-row gap-4 rounded-xl border border-border bg-card p-4">
            <div className="relative w-full md:max-w-sm">
                <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search room number..."
                    className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {/* <SlidersHorizontal
                    size={17}
                    className="mr-1 text-muted-foreground"
                /> */}

                {filters.map((filter) => (
                    <button
                        key={filter.value}
                        type="button"
                        onClick={() => onFilterChange(filter.value)}
                        className={`rounded-lg px-3 py-2 text-xs font-medium transition cursor-pointer ${
                            activeFilter === filter.value
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-input bg-background text-muted-foreground hover:border-border hover:text-foreground'
                        }`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default HousekeepingToolbar

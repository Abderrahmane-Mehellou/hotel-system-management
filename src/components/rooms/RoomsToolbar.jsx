import { Search, LayoutGrid, List } from 'lucide-react'

function RoomsToolbar({
    search = '',
    onSearchChange,
    floors = [],
    selectedFloor = 'all',
    onFloorChange,
    viewMode = 'grid',
    onViewModeChange,
}) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search and Floor */}
            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                <div className="relative flex-1 sm:max-w-sm">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) =>
                            onSearchChange?.(event.target.value)
                        }
                        placeholder="Search room number or type..."
                        className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
                    />
                </div>

                <select
                    value={selectedFloor}
                    onChange={(event) => onFloorChange?.(event.target.value)}
                    className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none transition focus:border-primary"
                >
                    <option value="all">All Floors</option>

                    {floors.map((floor) => (
                        <option
                            key={floor}
                            value={floor}
                        >
                            {floor === 0 ? 'Ground Floor' : `Floor ${floor}`}
                        </option>
                    ))}

                    <option value="unassigned">Unassigned</option>
                </select>
            </div>

            {/* View Mode */}
            <div className="flex items-center self-end rounded-lg border border-border bg-card p-1 sm:self-auto">
                <button
                    type="button"
                    onClick={() => onViewModeChange?.('grid')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={`flex h-8 w-9 items-center justify-center rounded-md transition ${
                        viewMode === 'grid'
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                >
                    <LayoutGrid size={17} />
                </button>

                <button
                    type="button"
                    onClick={() => onViewModeChange?.('list')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    className={`flex h-8 w-9 items-center justify-center rounded-md transition ${
                        viewMode === 'list'
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                >
                    <List size={17} />
                </button>
            </div>
        </div>
    )
}

export default RoomsToolbar

import { useState } from 'react'
import { Search } from 'lucide-react'

const filters = [
    { value: 'all', label: 'All' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'pending', label: 'Pending' },
    { value: 'checked_in', label: 'Checked in' },
    { value: 'checked_out', label: 'Checked out' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'no_show', label: 'No Show' },
]

function ControlCenter({ onSearchChange, onFilterChange }) {
    const [search, setSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')

    const handleSearch = (e) => {
        setSearch(e.target.value)
        onSearchChange?.(e.target.value)
    }

    const handleFilter = (value) => {
        setActiveFilter(value)
        onFilterChange?.(value)
    }

    return (
        <div className="flex flex-row gap-5">
            <div className="relative w-full max-w-md">
                <Search
                    className="
            absolute
            inset-s-3
            top-1/2
            h-5
            w-5
            -translate-y-1/2
            text-muted-foreground
        "
                />

                <input
                    type="text"
                    value={search}
                    onChange={handleSearch}
                    placeholder="Search by guest name or room"
                    className="
            h-12
            w-full
            rounded-lg
            border
            border-border
            bg-card
            py-2
            ps-11
            pe-4
            text-sm
            text-card-foreground
            placeholder:text-muted-foreground
            focus:outline-none
            focus:ring-2
            focus:ring-amber-500/40
        "
                />
            </div>

            <div className="flex flex-wrap gap-2">
                {filters.map((item) => {
                    const isActive = activeFilter === item.value
                    return (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => handleFilter(item.value)}
                            className={`rounded-xl border-2 border-border px-5 py-1.5 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-foreground text-card'
                                    : 'bg-card text-foreground'
                            }`}
                        >
                            {item.label}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default ControlCenter

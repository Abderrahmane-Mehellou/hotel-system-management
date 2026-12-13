import { Search, X } from 'lucide-react'

function ControlCenter({ search, onSearchChange }) {
    return (
        <div className="w-full px-[2.2%] pt-5">
            <div className="relative w-full max-w-72">
                <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8173]"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search guests..."
                    className="h-[38px] w-full rounded-lg border border-[#302C25] bg-[#191815] py-2 pl-9 pr-9 text-sm text-[#F5F1E8] outline-none transition placeholder:text-[#82796B] focus:border-[#B08540]"
                />

                {search && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8173] hover:text-[#F5F1E8]"
                    >
                        <X size={15} />
                    </button>
                )}
            </div>
        </div>
    )
}

export default ControlCenter

import { Plus } from 'lucide-react'

function Header({ totalGuests = 0, onAddGuest }) {
    return (
        <header className="flex w-full flex-col gap-5 px-[2.2%] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                    Guests
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    {totalGuests} registered guests
                </p>
            </div>

            <button
                type="button"
                onClick={onAddGuest}
                className="flex w-fit items-center gap-2 rounded-lg bg-[#B08540] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#987137]"
            >
                <Plus size={17} />
                Add Guest
            </button>
        </header>
    )
}

export default Header

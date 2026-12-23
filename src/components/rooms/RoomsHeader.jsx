import { Plus, BedDouble } from 'lucide-react'

function RoomsHeader({
    totalRooms = 0,
    totalFloors = 0,
    onAddRoom,
    onAddRoomType,
}) {
    return (
        <header className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Rooms
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    {totalRooms} rooms across {totalFloors} floors
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={onAddRoomType}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-semibold text-foreground shadow-sm transition hover:bg-secondary active:scale-[0.98]"
                >
                    <BedDouble size={17} />
                    Add Room Type
                </button>

                <button
                    type="button"
                    onClick={onAddRoom}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110 active:scale-[0.98]"
                >
                    <Plus size={18} />
                    Add Room
                </button>
            </div>
        </header>
    )
}

export default RoomsHeader

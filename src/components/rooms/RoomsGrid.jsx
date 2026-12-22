import RoomCard from './RoomCard'

function RoomsGrid({ rooms = [] }) {
    if (rooms.length === 0) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <span className="text-2xl">🛏️</span>
                </div>

                <h3 className="text-base font-semibold text-foreground">
                    No rooms found
                </h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    There are no rooms to display. Add a room to get started.
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {rooms.map((room) => (
                <RoomCard
                    key={room._id}
                    room={room}
                />
            ))}
        </div>
    )
}

export default RoomsGrid

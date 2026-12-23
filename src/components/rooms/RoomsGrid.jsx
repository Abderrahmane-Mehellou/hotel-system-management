import RoomCard from './RoomCard'

function RoomsGrid({ rooms, onRoomClick }) {
    if (!rooms.length) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border">
                <p className="text-sm text-muted-foreground">No rooms found</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {rooms.map((room) => (
                <RoomCard
                    key={room._id}
                    room={room}
                    onClick={onRoomClick}
                />
            ))}
        </div>
    )
}

export default RoomsGrid

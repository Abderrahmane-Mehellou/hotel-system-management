import { useState } from 'react'
import { LoaderCircle, AlertCircle } from 'lucide-react'

import useRooms from '../hooks/rooms/useRooms'

import RoomsHeader from '../components/rooms/RoomsHeader'
import RoomStatusFilters from '../components/rooms/RoomStatusFilters'
import RoomsToolbar from '../components/rooms/RoomsToolbar'
import RoomsGrid from '../components/rooms/RoomsGrid'
import RoomsList from '../components/rooms/RoomsList'

function Rooms() {
    const [selectedStatus, setSelectedStatus] = useState('all')
    const [search, setSearch] = useState('')
    const [selectedFloor, setSelectedFloor] = useState('all')
    const [viewMode, setViewMode] = useState('grid')

    const { data, isLoading, isError, refetch } = useRooms({
        page: 1,
        limit: 100,
        status: 'all',
    })

    const rooms = data?.data?.rooms ?? []

    // Calculate room counts
    const counts = {
        all: rooms.length,
        ready: rooms.filter((room) => room.operationalStatus === 'ready')
            .length,
        maintenance: rooms.filter(
            (room) => room.operationalStatus === 'maintenance'
        ).length,
        out_of_service: rooms.filter(
            (room) => room.operationalStatus === 'out_of_service'
        ).length,
    }

    // Get available floors
    const floors = [
        ...new Set(
            rooms
                .map((room) => room.floor)
                .filter((floor) => Number.isInteger(floor))
        ),
    ].sort((a, b) => a - b)

    // Apply local filters
    const filteredRooms = rooms.filter((room) => {
        const matchesStatus =
            selectedStatus === 'all' ||
            room.operationalStatus === selectedStatus

        const searchValue = search.trim().toLowerCase()

        const matchesSearch =
            !searchValue ||
            room.roomNumber?.toLowerCase().includes(searchValue) ||
            room.roomType?.name?.toLowerCase().includes(searchValue)

        const matchesFloor =
            selectedFloor === 'all'
                ? true
                : selectedFloor === 'unassigned'
                  ? !Number.isInteger(room.floor)
                  : room.floor === Number(selectedFloor)

        return matchesStatus && matchesSearch && matchesFloor
    })

    function handleAddRoom() {
        // Add Room modal will be connected in a later step.
    }

    return (
        <div className="flex min-h-full w-full flex-col gap-6 px-[2%] pb-10 pt-6">
            <RoomsHeader
                totalRooms={rooms.length}
                totalFloors={floors.length}
                onAddRoom={handleAddRoom}
            />

            <RoomStatusFilters
                selectedStatus={selectedStatus}
                counts={counts}
                onStatusChange={setSelectedStatus}
            />

            <RoomsToolbar
                search={search}
                onSearchChange={setSearch}
                floors={floors}
                selectedFloor={selectedFloor}
                onFloorChange={setSelectedFloor}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
            />

            {isLoading && (
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
                    <LoaderCircle
                        size={28}
                        className="animate-spin"
                    />
                    <p className="text-sm">Loading rooms...</p>
                </div>
            )}

            {isError && !isLoading && (
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
                    <AlertCircle
                        size={30}
                        className="text-red-500"
                    />

                    <h3 className="font-semibold text-foreground">
                        Failed to load rooms
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        Something went wrong while fetching your rooms.
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {!isLoading && !isError && (
                <>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing{' '}
                            <span className="font-semibold text-foreground">
                                {filteredRooms.length}
                            </span>{' '}
                            of{' '}
                            <span className="font-semibold text-foreground">
                                {rooms.length}
                            </span>{' '}
                            rooms
                        </p>
                    </div>

                    {viewMode === 'grid' ? (
                        <RoomsGrid rooms={filteredRooms} />
                    ) : (
                        <RoomsList rooms={filteredRooms} />
                    )}
                </>
            )}
        </div>
    )
}

export default Rooms

import { useState } from 'react'
import { LoaderCircle, AlertCircle } from 'lucide-react'

import useRooms from '../hooks/rooms/useRooms'

import RoomDetails from '../components/rooms/RoomDetails'
import RoomsHeader from '../components/rooms/RoomsHeader'
import RoomStatusFilters from '../components/rooms/RoomStatusFilters'
import RoomsToolbar from '../components/rooms/RoomsToolbar'
import RoomsGrid from '../components/rooms/RoomsGrid'
import RoomsList from '../components/rooms/RoomsList'
import AddRoomModal from '../components/rooms/AddRoomModal'
import AddRoomTypeModal from '../components/roomType/AddRoomTypeModal'

import useCreateRoomType from '../hooks/roomType/useCreateRoomType'
import useUpdateRoom from '../hooks/rooms/useUpdateRoom'
import EditRoomModal from '../components/rooms/EditRoomModal'
import useRoomTypes from '../hooks/roomType/useRoomTypes'
import useCreateRoom from '../hooks/rooms/useCreateRoom'

function Rooms() {
    const [selectedStatus, setSelectedStatus] = useState('all')
    const [search, setSearch] = useState('')
    const [selectedFloor, setSelectedFloor] = useState('all')
    const [viewMode, setViewMode] = useState('grid')
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [selectedRoom, setSelectedRoom] = useState(null)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isAddRoomTypeModalOpen, setIsAddRoomTypeModalOpen] = useState(false)

    const updateRoomMutation = useUpdateRoom()
    const createRoomTypeMutation = useCreateRoomType()
    const createRoomMutation = useCreateRoom()
    const { data: roomTypesData, isLoading: isRoomTypesLoading } =
        useRoomTypes()

    const { data, isLoading, isError, refetch } = useRooms({
        page: 1,
        limit: 100,
        status: 'all',
    })

    const roomTypes = roomTypesData?.data?.roomTypes ?? []
    const rooms = data?.data?.rooms ?? []

    const currentSelectedRoom =
        rooms.find((room) => room._id === selectedRoom?._id) ?? selectedRoom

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
        setIsAddModalOpen(true)
    }

    function handleCreateRoom(roomData) {
        createRoomMutation.mutate(roomData, {
            onSuccess: () => {
                setIsAddModalOpen(false)
            },
        })
    }

    function handleEditRoom(room) {
        setSelectedRoom(room)
        setIsEditModalOpen(true)
    }

    function handleUpdateRoom(roomData) {
        updateRoomMutation.mutate(
            {
                roomId: selectedRoom._id,
                roomData,
            },
            {
                onSuccess: () => {
                    setIsEditModalOpen(false)
                    setSelectedRoom(null)
                },
            }
        )
    }

    function handleCreateRoomType(roomTypeData) {
        createRoomTypeMutation.mutate(roomTypeData, {
            onSuccess: () => {
                setIsAddRoomTypeModalOpen(false)
            },
        })
    }

    return (
        <div className="flex min-h-full w-full flex-col gap-6 px-[2%] pb-10 pt-6">
            <RoomsHeader
                totalRooms={rooms.length}
                totalFloors={floors.length}
                onAddRoom={handleAddRoom}
                onAddRoomType={() => setIsAddRoomTypeModalOpen(true)}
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
                        <RoomsGrid
                            rooms={filteredRooms}
                            onRoomClick={setSelectedRoom}
                        />
                    ) : (
                        <RoomsList
                            rooms={filteredRooms}
                            onRoomClick={setSelectedRoom}
                        />
                    )}
                </>
            )}

            <AddRoomModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleCreateRoom}
                roomTypes={roomTypes}
                isPending={createRoomMutation.isPending}
                serverError={
                    createRoomMutation.error?.response?.data?.message || ''
                }
            />
            <RoomDetails
                room={currentSelectedRoom}
                onClose={() => setSelectedRoom(null)}
                onEdit={handleEditRoom}
            />

            <EditRoomModal
                room={selectedRoom}
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleUpdateRoom}
                roomTypes={roomTypes}
                isPending={updateRoomMutation.isPending}
                serverError={
                    updateRoomMutation.error?.response?.data?.message || ''
                }
            />

            <AddRoomTypeModal
                isOpen={isAddRoomTypeModalOpen}
                onClose={() => setIsAddRoomTypeModalOpen(false)}
                onSubmit={handleCreateRoomType}
                isPending={createRoomTypeMutation.isPending}
                serverError={
                    createRoomTypeMutation.error?.response?.data?.message || ''
                }
            />
        </div>
    )
}

export default Rooms

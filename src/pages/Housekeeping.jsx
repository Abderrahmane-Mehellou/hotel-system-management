import { useState } from 'react'
import { toast } from 'sonner'

import HousekeepingHeader from '../components/housekeeping/HousekeepingHeader'
import HousekeepingRoomsGrid from '../components/housekeeping/HousekeepingRoomsGrid'
import UpdateHousekeepingStatusModal from '../components/housekeeping/UpdateHousekeepingStatusModal'
import HousekeepingStats from '../components/housekeeping/HousekeepingStats'
import HousekeepingToolbar from '../components/housekeeping/HousekeepingToolbar'

import useHousekeepingRooms from '../hooks/housekeeping/useHousekeepingRooms'
import useUpdateHousekeepingStatus from '../hooks/housekeeping/useUpdateHousekeepingStatus'

function Housekeeping() {
    const [selectedRoom, setSelectedRoom] = useState(null)
    const [search, setSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')

    const { data, isLoading, isError, error, refetch, isFetching } =
        useHousekeepingRooms({ limit: 100 })

    const updateMutation = useUpdateHousekeepingStatus()

    const rooms = data?.data?.rooms || []

    const filteredRooms = rooms.filter((room) => {
        const matchesSearch = room.roomNumber
            .toLowerCase()
            .includes(search.trim().toLowerCase())

        const matchesFilter =
            activeFilter === 'all' ||
            (activeFilter === 'maintenance'
                ? room.operationalStatus === 'maintenance' ||
                  room.operationalStatus === 'out_of_service'
                : room.housekeepingStatus === activeFilter)

        return matchesSearch && matchesFilter
    })

    function handleUpdateStatus(values) {
        updateMutation.mutate(values, {
            onSuccess: () => {
                toast.success('Housekeeping status updated successfully')
                setSelectedRoom(null)
            },
            onError: (error) => {
                toast.error(
                    error.response?.data?.message ||
                        'Failed to update housekeeping status'
                )
            },
        })
    }

    return (
        <div className="flex h-full w-full flex-col gap-7">
            <HousekeepingHeader
                onRefreshStatus={refetch}
                rooms={rooms}
                isRefreshing={isFetching}
            />

            <HousekeepingStats rooms={rooms} />

            <div className="px-[2.2%]">
                {isLoading ? (
                    <div className="py-16 text-center text-sm text-muted-foreground">
                        Loading rooms...
                    </div>
                ) : isError ? (
                    <div className="py-16 text-center">
                        <p className="text-sm text-red-500">
                            {error.response?.data?.message ||
                                'Failed to load housekeeping rooms'}
                        </p>

                        <button
                            type="button"
                            onClick={() => refetch()}
                            className="mt-4 rounded-lg bg-[#B08540] px-4 py-2 text-sm font-medium text-white hover:bg-[#987137]"
                        >
                            Try Again
                        </button>
                    </div>
                ) : (
                    <>
                        <HousekeepingToolbar
                            search={search}
                            onSearchChange={setSearch}
                            activeFilter={activeFilter}
                            onFilterChange={setActiveFilter}
                        />

                        <HousekeepingRoomsGrid
                            rooms={filteredRooms}
                            onUpdateStatus={setSelectedRoom}
                            isUpdating={updateMutation.isPending}
                        />
                    </>
                )}
            </div>

            {isFetching && !isLoading && (
                <p className="px-[2.2%] text-xs text-muted-foreground">
                    Refreshing rooms...
                </p>
            )}

            {selectedRoom && (
                <UpdateHousekeepingStatusModal
                    room={selectedRoom}
                    onClose={() => setSelectedRoom(null)}
                    onSubmit={handleUpdateStatus}
                    isLoading={updateMutation.isPending}
                />
            )}
        </div>
    )
}

export default Housekeeping

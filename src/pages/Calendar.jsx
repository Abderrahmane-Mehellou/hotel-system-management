import { useState } from 'react'

import Header from '../components/calendar/Header'
import CalendarLegend from '../components/calendar/CalendarLegend'
import CalendarToolbar from '../components/calendar/CalendarToolbar'
import CalendarGrid from '../components/calendar/CalendarGrid'
import ReservationDetails from '../components/reservations/ReservationDetails'

import { mapReservation } from '../utils/reservationMapper'

import useCalendarRooms from '../hooks/calendar/useCalendarRooms'
import useCalendarReservations from '../hooks/calendar/useCalendarReservations'

function getMonthRange(date) {
    const year = date.getFullYear()
    const month = date.getMonth()

    return {
        from: new Date(year, month, 1).toISOString(),
        to: new Date(year, month + 1, 1).toISOString(),
    }
}

function Calendar() {
    const [currentDate, setCurrentDate] = useState(() => new Date())
    const [selectedReservation, setSelectedReservation] = useState(null)
    const [selectedFloor, setSelectedFloor] = useState('all')

    const { from, to } = getMonthRange(currentDate)

    const { data, isLoading, isError } = useCalendarReservations({ from, to })

    const {
        data: roomsData,
        isLoading: isRoomsLoading,
        isError: isRoomsError,
    } = useCalendarRooms()

    const rooms = roomsData?.data?.rooms ?? []

    const floors = [
        ...new Set(
            rooms
                .filter((room) => Number.isInteger(room.floor))
                .map((room) => room.floor)
        ),
    ].sort((a, b) => a - b)

    const hasUnassignedRooms = rooms.some(
        (room) => !Number.isInteger(room.floor)
    )

    const filteredRooms =
        selectedFloor === 'all'
            ? rooms
            : selectedFloor === 'unassigned'
              ? rooms.filter((room) => !Number.isInteger(room.floor))
              : rooms.filter((room) => room.floor === selectedFloor)

    function handlePreviousMonth() {
        setCurrentDate(
            (date) => new Date(date.getFullYear(), date.getMonth() - 1, 1)
        )
    }

    function handleNextMonth() {
        setCurrentDate(
            (date) => new Date(date.getFullYear(), date.getMonth() + 1, 1)
        )
    }

    function handleToday() {
        setCurrentDate(new Date())
    }

    function handleReservationClick(reservation) {
        setSelectedReservation(mapReservation(reservation))
    }

    const reservations = data?.data?.reservations ?? []

    return (
        <div className="flex min-h-full w-full flex-col gap-4 pb-10 px-[2%]">
            <Header />

            <CalendarToolbar
                currentDate={currentDate}
                onPreviousMonth={handlePreviousMonth}
                onNextMonth={handleNextMonth}
                onToday={handleToday}
                floors={floors}
                selectedFloor={selectedFloor}
                onFloorChange={setSelectedFloor}
                hasUnassignedRooms={hasUnassignedRooms}
            />

            <CalendarLegend />

            <CalendarGrid
                rooms={filteredRooms}
                reservations={reservations}
                currentDate={currentDate}
                onReservationClick={handleReservationClick}
            />

            {selectedReservation && (
                <ReservationDetails
                    item={selectedReservation}
                    onClose={() => setSelectedReservation(null)}
                />
            )}

            <div className="px-[5%]">
                {isLoading && (
                    <p className="text-sm text-muted-foreground">
                        Loading calendar reservations...
                    </p>
                )}

                {isError && (
                    <p className="text-sm text-red-500">
                        Failed to load calendar reservations.
                    </p>
                )}
            </div>

            <div className="px-[5%]">
                {isRoomsLoading && (
                    <p className="text-sm text-muted-foreground">
                        Loading rooms...
                    </p>
                )}

                {isRoomsError && (
                    <p className="text-sm text-red-500">
                        Failed to load rooms.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Calendar

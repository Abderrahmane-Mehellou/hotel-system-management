import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getRooms } from '../../services/roomService'

export default function useCalendarRooms() {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['calendar', 'rooms', selectedHotelId],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getRooms({
                page: 1,
                limit: 100,
                status: null,
            })
        },

        enabled: Boolean(selectedHotelId),
        staleTime: 60 * 1000,
        retry: 1,
    })
}

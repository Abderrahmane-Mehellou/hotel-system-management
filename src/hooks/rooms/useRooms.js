import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getRooms } from '../../services/roomService'

export default function useRooms({
    page = 1,
    limit = 100,
    status = 'all',
    roomType,
} = {}) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['rooms', selectedHotelId, page, limit, status, roomType],
        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getRooms({
                page,
                limit,
                status,
                roomType,
            })
        },
        enabled: Boolean(selectedHotelId),
        staleTime: 60 * 1000,
        retry: 1,
    })
}

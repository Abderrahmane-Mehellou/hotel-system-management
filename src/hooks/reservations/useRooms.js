import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getRooms } from '../../services/roomService'

export default function useRooms() {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['rooms', selectedHotelId, 'ready'],
        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getRooms({
                page: 1,
                limit: 100,
                status: 'ready',
            })
        },
        enabled: Boolean(selectedHotelId),
        staleTime: 60 * 1000,
        retry: 1,
    })
}

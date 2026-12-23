import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getRoomTypes } from '../../services/roomTypeService'

export default function useRoomTypes() {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['roomTypes', selectedHotelId],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getRoomTypes()
        },

        enabled: Boolean(selectedHotelId),
        staleTime: 5 * 60 * 1000,
        retry: 1,
    })
}

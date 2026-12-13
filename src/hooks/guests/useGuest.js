import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getGuest } from '../../services/guestService'

export default function useGuest(guestId) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['guest', selectedHotelId, guestId],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)
            return getGuest(guestId)
        },

        enabled: Boolean(selectedHotelId && guestId),
        retry: 1,
        staleTime: 60 * 1000,
    })
}

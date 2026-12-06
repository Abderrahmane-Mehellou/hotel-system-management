import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getGuests } from '../../services/guestService'

export default function useGuests(search = '') {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['guests', selectedHotelId, search],
        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getGuests({
                page: 1,
                limit: 100,
                search,
            })
        },
        enabled: Boolean(selectedHotelId),
        staleTime: 60 * 1000,
        retry: 1,
    })
}

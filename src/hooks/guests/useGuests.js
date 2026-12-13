import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getGuests } from '../../services/guestService'

export default function useGuests({ page = 1, limit = 8, search = '' } = {}) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['guests', selectedHotelId, page, limit, search],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getGuests({
                page,
                limit,
                search,
            })
        },

        enabled: Boolean(selectedHotelId),
        retry: 1,
        staleTime: 60 * 1000,
        placeholderData: (previousData) => previousData,
    })
}

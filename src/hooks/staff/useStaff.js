import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getStaff } from '../../services/staffService'

export default function useStaff({
    page = 1,
    limit = 8,
    role = 'all',
    status = 'all',
} = {}) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['staff', selectedHotelId, page, limit, role, status],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getStaff({
                page,
                limit,
                role,
                status,
            })
        },

        enabled: Boolean(selectedHotelId),
        staleTime: 60 * 1000,
        retry: 1,
    })
}

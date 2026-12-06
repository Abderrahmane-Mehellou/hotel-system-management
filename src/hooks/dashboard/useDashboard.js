import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getDashboardStats } from '../../services/dashboardService'
import { getActiveHotelId } from '../../services/hotelContext'

export default function useDashboard({ from, to } = {}) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['dashboard', selectedHotelId, from, to],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            console.log('Selected Hotel ID:', selectedHotelId)

            console.log('Active Hotel ID:', getActiveHotelId())

            return getDashboardStats({ from, to })
        },

        enabled: Boolean(selectedHotelId),
        retry: 1,
        staleTime: 60 * 1000,
    })
}

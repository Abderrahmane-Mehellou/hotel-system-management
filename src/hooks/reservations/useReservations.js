import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getReservations } from '../../services/reservationService'

export default function useReservations({ page, status }) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['reservations', selectedHotelId, page, status],
        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getReservations({
                page,
                limit: 8,
                status,
            })
        },
        enabled: Boolean(selectedHotelId),
        retry: 1,
        staleTime: 60 * 1000,
        placeholderData: (previousData) => previousData,
    })
}

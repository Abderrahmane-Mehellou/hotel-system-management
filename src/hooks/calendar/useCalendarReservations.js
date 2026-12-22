import { useQuery } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { getReservations } from '../../services/reservationService'

export default function useCalendarReservations({ from, to }) {
    const { selectedHotelId } = useHotel()

    return useQuery({
        queryKey: ['calendar', 'reservations', selectedHotelId, from, to],

        queryFn: async () => {
            setActiveHotelId(selectedHotelId)

            return getReservations({
                page: 1,
                limit: 100,
                from,
                to,
                overlap: true,
            })
        },

        enabled: Boolean(selectedHotelId && from && to),
        retry: 1,
        staleTime: 60 * 1000,
    })
}

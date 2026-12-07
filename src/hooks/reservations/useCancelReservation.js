import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { cancelReservation } from '../../services/reservationService'

export default function useCancelReservation() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (id) => {
            if (!selectedHotelId) {
                throw new Error('Please select a hotel first.')
            }

            if (!id) {
                throw new Error('Reservation ID is required.')
            }

            setActiveHotelId(selectedHotelId)

            return cancelReservation(id)
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['reservations', selectedHotelId],
            })

            queryClient.invalidateQueries({
                queryKey: ['rooms', selectedHotelId],
            })
        },
    })
}

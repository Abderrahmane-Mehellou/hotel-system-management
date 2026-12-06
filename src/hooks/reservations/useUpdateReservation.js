import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { updateReservation } from '../../services/reservationService'

export default function useUpdateReservation() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async ({ id, ...reservationData }) => {
            if (!selectedHotelId) {
                throw new Error('Please select a hotel first.')
            }

            if (!id) {
                throw new Error('Reservation ID is required.')
            }

            setActiveHotelId(selectedHotelId)

            return updateReservation(id, reservationData)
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

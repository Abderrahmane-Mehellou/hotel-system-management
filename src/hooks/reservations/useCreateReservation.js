import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { createReservation } from '../../services/reservationService'

export default function useCreateReservation() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (reservationData) => {
            if (!selectedHotelId) {
                throw new Error('Please select a hotel first.')
            }

            setActiveHotelId(selectedHotelId)

            return createReservation(reservationData)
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

export async function updateReservation(id, reservationData) {
    const response = await api.patch(`/reservations/${id}`, reservationData)

    return response.data
}

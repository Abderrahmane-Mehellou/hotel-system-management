import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { deleteGuest } from '../../services/guestService'

export default function useDeleteGuest() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (guestId) => {
            setActiveHotelId(selectedHotelId)
            return deleteGuest(guestId)
        },

        onSuccess: (_, guestId) => {
            queryClient.invalidateQueries({
                queryKey: ['guests', selectedHotelId],
            })

            queryClient.removeQueries({
                queryKey: ['guest', selectedHotelId, guestId],
            })
        },
    })
}

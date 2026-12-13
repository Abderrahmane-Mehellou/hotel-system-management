import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { updateGuest } from '../../services/guestService'

export default function useUpdateGuest() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async ({ guestId, guestData }) => {
            setActiveHotelId(selectedHotelId)
            return updateGuest(guestId, guestData)
        },

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ['guests', selectedHotelId],
            })

            queryClient.invalidateQueries({
                queryKey: ['guest', selectedHotelId, variables.guestId],
            })
        },
    })
}

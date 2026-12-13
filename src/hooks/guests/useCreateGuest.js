import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { createGuest } from '../../services/guestService'

export default function useCreateGuest() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (guestData) => {
            setActiveHotelId(selectedHotelId)
            return createGuest(guestData)
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['guests', selectedHotelId],
            })
        },
    })
}

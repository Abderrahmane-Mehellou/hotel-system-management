import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { createRoom } from '../../services/roomService'

export default function useCreateRoom() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (roomData) => {
            setActiveHotelId(selectedHotelId)

            return createRoom(roomData)
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['rooms', selectedHotelId],
            })
        },
    })
}

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { updateRoom } from '../../services/roomService'

export default function useUpdateRoom() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async ({ roomId, roomData }) => {
            setActiveHotelId(selectedHotelId)

            return updateRoom(roomId, roomData)
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['rooms', selectedHotelId],
            })
        },
    })
}

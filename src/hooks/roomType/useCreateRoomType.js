import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useHotel } from '../../context/HotelProvider'
import { setActiveHotelId } from '../../services/hotelContext'
import { createRoomType } from '../../services/roomTypeService'

export default function useCreateRoomType() {
    const queryClient = useQueryClient()
    const { selectedHotelId } = useHotel()

    return useMutation({
        mutationFn: async (roomTypeData) => {
            setActiveHotelId(selectedHotelId)
            return createRoomType(roomTypeData)
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['roomTypes', selectedHotelId],
            })
        },
    })
}

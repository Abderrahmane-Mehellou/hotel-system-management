import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../api/axios'

function useUpdateHousekeepingStatus() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ roomId, housekeepingStatus }) => {
            const { data } = await api.patch(`/rooms/${roomId}`, {
                housekeepingStatus,
            })

            return data
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['housekeeping', 'rooms'],
            })

            queryClient.invalidateQueries({
                queryKey: ['rooms'],
            })
        },
    })
}

export default useUpdateHousekeepingStatus

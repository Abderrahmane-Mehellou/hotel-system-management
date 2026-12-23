import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeStaff } from '../../services/staffService'

export default function useRemoveStaff() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (memberId) => removeStaff(memberId),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['staff'],
            })
        },
    })
}

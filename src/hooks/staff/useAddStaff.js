import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addStaff } from '../../services/staffService'

export default function useAddStaff() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (memberData) => addStaff(memberData),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['staff'],
            })
        },
    })
}

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateStaff } from '../../services/staffService'

export default function useUpdateStaff() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ memberId, memberData }) =>
            updateStaff(memberId, memberData),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['staff'],
            })
        },
    })
}

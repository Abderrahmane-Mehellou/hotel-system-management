import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query'

import { toast } from 'sonner'

function handleGlobalError(error) {
    if (error.isMembershipSuspended) {
        toast.error('Hotel Access Suspended', {
            description:
                'Your membership in this hotel has been suspended. Please contact the hotel owner.',
            id: 'membership-suspended',
            duration: 6000,
        })
    }
}

const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: handleGlobalError,
    }),

    mutationCache: new MutationCache({
        onError: handleGlobalError,
    }),

    defaultOptions: {
        queries: {
            staleTime: 60 * 1000,
            gcTime: 5 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
})

export default queryClient

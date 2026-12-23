import { useQuery } from '@tanstack/react-query'
import { getHousekeepingRooms } from '../../services/housekeepingService'

function useHousekeepingRooms(params = {}) {
    return useQuery({
        queryKey: ['housekeeping', 'rooms', params],
        queryFn: () => getHousekeepingRooms(params),
        staleTime: 60 * 1000,
    })
}

export default useHousekeepingRooms

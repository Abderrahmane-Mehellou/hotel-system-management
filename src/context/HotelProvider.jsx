import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react'

import { useQuery, useQueryClient } from '@tanstack/react-query'

import { useAuth } from './AuthProvider'
import { getMyHotels } from '../services/hotelService'
import { setActiveHotelId } from '../services/hotelContext'

const HotelContext = createContext(null)

export function HotelProvider({ children }) {
    const { user, isAuthenticated } = useAuth()
    const queryClient = useQueryClient()

    const [selectedHotelId, setSelectedHotelId] = useState(null)

    const userId = user?.id

    const {
        data: hotels = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ['hotels', 'my-hotels', userId],
        queryFn: async () => {
            const response = await getMyHotels()
            return response.data.hotels
        },
        enabled: Boolean(isAuthenticated && userId),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    })

    // Reset the selected hotel when the authenticated user changes.
    useEffect(() => {
        setSelectedHotelId(null)
    }, [userId])

    // Automatically select the first available hotel.
    const selectedHotel = useMemo(() => {
        if (!hotels.length) return null

        return hotels.find((hotel) => hotel.id === selectedHotelId) ?? hotels[0]
    }, [hotels, selectedHotelId])

    // Synchronize the active hotel and refresh hotel-related queries.
    const selectHotel = useCallback(
        (hotelId) => {
            const hotelExists = hotels.some((hotel) => hotel.id === hotelId)

            if (!hotelExists) return

            // Update the active hotel before triggering new requests.
            setActiveHotelId(hotelId)
            setSelectedHotelId(hotelId)

            // Invalidate hotel-related queries, but preserve auth and hotel list.
            queryClient.invalidateQueries({
                predicate: (query) => {
                    const queryKey = query.queryKey

                    const isAuthQuery = queryKey[0] === 'auth'

                    const isMyHotelsQuery =
                        queryKey[0] === 'hotels' && queryKey[1] === 'my-hotels'

                    return !isAuthQuery && !isMyHotelsQuery
                },
            })
        },
        [hotels, queryClient]
    )

    // Keep the active hotel synchronized with the selected hotel.
    useEffect(() => {
        setActiveHotelId(selectedHotel?.id ?? null)

        return () => {
            setActiveHotelId(null)
        }
    }, [selectedHotel?.id])

    const value = {
        hotels,
        selectedHotel,
        selectedHotelId: selectedHotel?.id ?? null,
        selectHotel,
        isLoading,
        isError,
        error,
        refetchHotels: refetch,
        hasHotels: hotels.length > 0,
    }

    return (
        <HotelContext.Provider value={value}>{children}</HotelContext.Provider>
    )
}

export function useHotel() {
    const context = useContext(HotelContext)

    if (!context) {
        throw new Error('useHotel must be used within a HotelProvider')
    }

    return context
}

import { createContext, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import {
    getCurrentUser,
    login as loginService,
    logout as logoutService,
} from '../services/authService'

const AuthContext = createContext(null)

const AUTH_QUERY_KEY = ['auth', 'user']

export function AuthProvider({ children }) {
    const queryClient = useQueryClient()

    // Restore the authenticated user when the app starts.
    const {
        data: user,
        isLoading,
        error: authError,
    } = useQuery({
        queryKey: AUTH_QUERY_KEY,
        queryFn: async () => {
            try {
                const response = await getCurrentUser()
                return response.data.user
            } catch (error) {
                if (error.response?.status === 401) {
                    return null
                }

                throw error
            }
        },
        retry: false,
        staleTime: 5 * 60 * 1000,
    })

    // Login
    const loginMutation = useMutation({
        mutationFn: loginService,
        onSuccess: (response) => {
            queryClient.setQueryData(AUTH_QUERY_KEY, response.data.user)
        },
    })

    // Logout
    const logoutMutation = useMutation({
        mutationFn: logoutService,
        onSuccess: () => {
            queryClient.setQueryData(AUTH_QUERY_KEY, null)
        },
    })

    const value = {
        user: user ?? null,
        isLoading,
        isAuthenticated: Boolean(user),
        authError,

        login: loginMutation.mutateAsync,
        isLoggingIn: loginMutation.isPending,
        loginError: loginMutation.error,

        logout: logoutMutation.mutateAsync,
        isLoggingOut: logoutMutation.isPending,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return context
}

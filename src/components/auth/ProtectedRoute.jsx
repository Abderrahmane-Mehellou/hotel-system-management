import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'

function ProtectedRoute({ children }) {
    const { user, isLoading, authError } = useAuth()
    const location = useLocation()

    // Wait until the authentication check is complete.
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Checking authentication...</p>
            </div>
        )
    }

    // Do not redirect on server/network errors.
    if (authError) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Unable to verify your session. Please refresh the page.</p>
            </div>
        )
    }

    // Redirect unauthenticated users to login.
    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        )
    }

    return children
}

export default ProtectedRoute

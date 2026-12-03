import api from '../api/axios'
import { fetchCsrfToken } from './csrfService'

export async function register(data) {
    const response = await api.post('/auth/register', data)

    return response.data
}

export async function login(credentials) {
    const response = await api.post('/auth/login', credentials)

    // The JWT cookie is now available.
    // Refresh the CSRF token because its session binding has changed.
    await fetchCsrfToken({ refresh: true })

    return response.data
}

export async function logout() {
    const response = await api.post('/auth/logout')

    // The JWT cookie has been cleared by the backend.
    // Refresh the CSRF token for the unauthenticated session.
    await fetchCsrfToken({ refresh: true })

    return response.data
}

export async function getCurrentUser() {
    const response = await api.get('/auth/me')

    return response.data
}

export async function verifyEmail(token) {
    const response = await api.post('/auth/verify-email', {
        token,
    })

    return response.data
}

export async function resendVerificationEmail(email) {
    const response = await api.post('/auth/resend-verification', {
        email,
    })

    return response.data
}

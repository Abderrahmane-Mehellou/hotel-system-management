import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message

        if (
            error.response?.status === 403 &&
            message === 'Your membership in this hotel has been suspended'
        ) {
            error.isMembershipSuspended = true
        }

        return Promise.reject(error)
    }
)

export default api

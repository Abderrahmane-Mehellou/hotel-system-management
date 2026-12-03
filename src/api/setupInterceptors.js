import api from './axios'
import { fetchCsrfToken, getCsrfToken } from '../services/csrfService'

let interceptorsInstalled = false

export function setupApiInterceptors() {
    if (interceptorsInstalled) return

    api.interceptors.request.use(async (config) => {
        const method = config.method?.toLowerCase()

        const requiresCsrf = ['post', 'put', 'patch', 'delete'].includes(method)

        if (!requiresCsrf) return config

        let token = getCsrfToken()

        if (!token) {
            token = await fetchCsrfToken()
        }

        config.headers['x-csrf-token'] = token

        return config
    })

    interceptorsInstalled = true
}

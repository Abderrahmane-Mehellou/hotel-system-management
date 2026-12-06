import api from './axios'
import { fetchCsrfToken, getCsrfToken } from '../services/csrfService'
import { getActiveHotelId } from '../services/hotelContext'

let interceptorsInstalled = false

export function setupApiInterceptors() {
    if (interceptorsInstalled) return

    api.interceptors.request.use(async (config) => {
        const requestUrl = config.url ?? ''
        const method = config.method?.toLowerCase()

        // 1. Add the active hotel ID when required
        const hotelId = getActiveHotelId()

        const isHotelIndependentRequest =
            requestUrl.includes('/hotels/my-hotels') ||
            requestUrl.includes('/csrf-token') ||
            requestUrl.includes('/auth/')

        if (hotelId && !isHotelIndependentRequest) {
            config.headers['x-hotel-id'] = hotelId
        }

        // 2. Add CSRF token only to mutation requests
        const requiresCsrf = ['post', 'put', 'patch', 'delete'].includes(method)

        if (requiresCsrf) {
            let token = getCsrfToken()

            if (!token) {
                token = await fetchCsrfToken()
            }

            config.headers['x-csrf-token'] = token
        }

        return config
    })

    interceptorsInstalled = true
}

import api from '../api/axios'

let csrfToken = null
let csrfRequest = null

export async function fetchCsrfToken({ refresh = false } = {}) {
    if (csrfRequest && !refresh) {
        return csrfRequest
    }

    csrfRequest = api
        .get('/csrf-token', {
            params: refresh ? { refresh: 1 } : undefined,
        })
        .then((response) => {
            csrfToken = response.data.csrfToken
            return csrfToken
        })
        .finally(() => {
            csrfRequest = null
        })

    return csrfRequest
}

export function getCsrfToken() {
    return csrfToken
}

export function clearCsrfToken() {
    csrfToken = null
}

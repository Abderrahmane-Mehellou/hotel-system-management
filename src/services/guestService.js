import api from '../api/axios'

export async function getGuests({ page = 1, limit = 100, search = '' } = {}) {
    const response = await api.get('/guests', {
        params: {
            page,
            limit,
            ...(search.trim() && { search: search.trim() }),
        },
    })

    return response.data
}

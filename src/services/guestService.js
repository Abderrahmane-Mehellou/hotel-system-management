import api from '../api/axios'

export async function getGuests({ page = 1, limit = 8, search } = {}) {
    const response = await api.get('/guests', {
        params: {
            page,
            limit,
            ...(search?.trim() && { search: search.trim() }),
        },
    })

    return response.data
}

export async function getGuest(id) {
    const response = await api.get(`/guests/${id}`)

    return response.data
}

export async function createGuest(guestData) {
    const response = await api.post('/guests', guestData)

    return response.data
}

export async function updateGuest(id, guestData) {
    const response = await api.patch(`/guests/${id}`, guestData)

    return response.data
}

export async function deleteGuest(id) {
    const response = await api.delete(`/guests/${id}`)

    return response.data
}

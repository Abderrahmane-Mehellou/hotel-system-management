import api from '../api/axios'

export async function getRooms({
    page = 1,
    limit = 100,
    status = 'ready',
} = {}) {
    const response = await api.get('/rooms', {
        params: {
            page,
            limit,
            ...(status && { status }),
        },
    })

    return response.data
}

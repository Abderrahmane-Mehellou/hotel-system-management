import api from '../api/axios'

export async function getRooms({
    page = 1,
    limit = 100,
    status = 'all',
    roomType,
} = {}) {
    const response = await api.get('/rooms', {
        params: {
            page,
            limit,
            ...(status !== 'all' && { status }),
            ...(roomType && { roomType }),
        },
    })

    return response.data
}

export async function createRoom(roomData) {
    const response = await api.post('/rooms', roomData)

    return response.data
}

import api from '../api/axios'

export async function getRoomTypes() {
    const response = await api.get('/rooms/types')

    return response.data
}

export async function createRoomType(roomTypeData) {
    const response = await api.post('/rooms/types', roomTypeData)
    return response.data
}

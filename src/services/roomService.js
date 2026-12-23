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

export async function updateRoom(roomId, roomData) {
    const response = await api.patch(`/rooms/${roomId}`, roomData)

    return response.data
}

export async function uploadRoomImages(roomId, files) {
    const formData = new FormData()

    Array.from(files).forEach((file) => {
        formData.append('images', file)
    })

    const response = await api.post(`/rooms/${roomId}/images`, formData)

    return response.data
}

export async function deleteRoomImage(roomId, imageId) {
    const response = await api.delete(`/rooms/${roomId}/images/${imageId}`)

    return response.data
}

export async function replaceRoomImages(roomId, files) {
    const formData = new FormData()

    Array.from(files).forEach((file) => {
        formData.append('images', file)
    })

    const response = await api.put(`/rooms/${roomId}/images`, formData)

    return response.data
}

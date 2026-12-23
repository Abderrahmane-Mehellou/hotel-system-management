import api from '../api/axios'

export async function getHousekeepingRooms(params = {}) {
    const { data } = await api.get('/rooms', {
        params,
    })

    return data
}

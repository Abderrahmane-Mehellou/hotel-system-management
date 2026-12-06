import api from '../api/axios'

export async function getMyHotels() {
    const response = await api.get('/hotels/my-hotels')
    return response.data
}

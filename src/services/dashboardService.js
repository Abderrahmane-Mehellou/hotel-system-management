import api from '../api/axios'

export async function getDashboardStats({ from, to } = {}) {
    const response = await api.get('/dashboard/stats', {
        params: {
            ...(from && { from }),
            ...(to && { to }),
        },
    })

    return response.data.data
}

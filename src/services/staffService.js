import api from '../api/axios'

export async function getStaff({ page = 1, limit = 8, role, status } = {}) {
    const response = await api.get('/staff', {
        params: {
            page,
            limit,
            ...(role && role !== 'all' && { role }),
            ...(status && status !== 'all' && { status }),
        },
    })

    return response.data
}

export async function addStaff(memberData) {
    const response = await api.post('/staff', memberData)
    return response.data
}

export async function updateStaff(memberId, memberData) {
    const response = await api.patch(`/staff/${memberId}`, memberData)
    return response.data
}

export async function removeStaff(memberId) {
    const response = await api.delete(`/staff/${memberId}`)
    return response.data
}

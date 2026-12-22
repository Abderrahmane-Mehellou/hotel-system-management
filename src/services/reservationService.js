import api from '../api/axios'

export async function getReservations({
    page = 1,
    limit = 8,
    status,
    from,
    to,
    overlap = false,
} = {}) {
    const response = await api.get('/reservations', {
        params: {
            page,
            limit,
            ...(status && status !== 'all' && { status }),
            ...(from && { from }),
            ...(to && { to }),
            ...(overlap && { overlap: true }),
        },
    })

    return response.data
}

export async function createReservation(reservationData) {
    const response = await api.post('/reservations', reservationData)

    return response.data
}

export async function updateReservation(id, reservationData) {
    const response = await api.patch(`/reservations/${id}`, reservationData)

    return response.data
}

export async function cancelReservation(id) {
    const response = await api.patch(`/reservations/${id}/cancel`)

    return response.data
}

export async function confirmReservation(id) {
    const response = await api.patch(`/reservations/${id}/confirm`)

    return response.data
}

export async function checkInReservation(id) {
    const response = await api.patch(`/reservations/${id}/check-in`)
    return response.data
}

export async function checkOutReservation(id) {
    const response = await api.patch(`/reservations/${id}/check-out`)
    return response.data
}

export async function markReservationNoShow(id) {
    const response = await api.patch(`/reservations/${id}/no-show`)
    return response.data
}

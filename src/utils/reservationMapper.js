const STATUS_LABELS = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    checked_in: 'Checked In',
    checked_out: 'Checked Out',
    cancelled: 'Cancelled',
    no_show: 'No Show',
}

const PAYMENT_LABELS = {
    unpaid: 'Unpaid',
    partially_paid: 'Partially Paid',
    paid: 'Paid',
    refunded: 'Refunded',
}

function parseDecimal(value) {
    if (typeof value === 'number') return value

    if (typeof value === 'string') {
        return Number(value)
    }

    if (value && typeof value === 'object') {
        if (typeof value.$numberDecimal === 'string') {
            return Number(value.$numberDecimal)
        }
    }

    return 0
}

export function mapReservation(reservation) {
    const guest = reservation.guest
    const firstName = guest?.firstName ?? ''
    const lastName = guest?.lastName ?? ''
    const name = `${firstName} ${lastName}`.trim() || 'Unknown Guest'

    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()

    return {
        id: reservation._id,
        reference: `RES-${reservation._id.slice(-8).toUpperCase()}`,
        initials: initials || '?',
        name,

        // IDs required for editing
        guestId: guest?._id ?? guest,
        roomId: reservation.room?._id ?? reservation.room,

        phone: guest?.phone ?? '',
        email: guest?.email ?? '',

        room: reservation.room?.roomNumber ?? '—',
        roomType: reservation.room?.roomType?.name ?? '',

        checkIn: reservation.checkIn,
        checkOut: reservation.checkOut,

        guests: (reservation.adults ?? 0) + (reservation.children ?? 0),
        adults: reservation.adults,
        children: reservation.children,

        status: STATUS_LABELS[reservation.status] ?? reservation.status,
        paymentStatus:
            PAYMENT_LABELS[reservation.paymentStatus] ??
            reservation.paymentStatus,

        pricePerNight: parseDecimal(reservation.pricePerNight),
        amount: parseDecimal(reservation.totalPrice),
        currency: reservation.currency ?? 'DZD',

        specialRequests: reservation.specialRequests,
    }
}

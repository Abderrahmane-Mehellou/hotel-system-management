const CSV_COLUMNS = [
    ['Reference', 'reference'],
    ['Guest Name', 'name'],
    ['Email', 'email'],
    ['Phone', 'phone'],
    ['Room', 'room'],
    ['Room Type', 'roomType'],
    ['Check-in', 'checkIn'],
    ['Check-out', 'checkOut'],
    ['Adults', 'adults'],
    ['Children', 'children'],
    ['Total Guests', 'guests'],
    ['Reservation Status', 'status'],
    ['Payment Status', 'paymentStatus'],
    ['Price Per Night', 'pricePerNight'],
    ['Total Amount', 'amount'],
    ['Currency', 'currency'],
    ['Special Requests', 'specialRequests'],
]

function escapeCsvValue(value) {
    const normalizedValue = value == null ? '' : String(value)

    // Prevent spreadsheet formula injection.
    const safeValue = /^[\s]*[=+\-@]/.test(normalizedValue)
        ? `'${normalizedValue}`
        : normalizedValue

    return `"${safeValue.replace(/"/g, '""')}"`
}

function formatDate(value) {
    if (!value) return ''

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return ''

    return date.toISOString().slice(0, 10)
}

export function exportReservationsToCSV(reservations) {
    if (!Array.isArray(reservations) || reservations.length === 0) {
        throw new Error('There are no reservations to export.')
    }

    const header = CSV_COLUMNS.map(([label]) => escapeCsvValue(label)).join(',')

    const rows = reservations.map((reservation) =>
        CSV_COLUMNS.map(([, key]) => {
            const value =
                key === 'checkIn' || key === 'checkOut'
                    ? formatDate(reservation[key])
                    : reservation[key]

            return escapeCsvValue(value)
        }).join(',')
    )

    const csvContent = '\uFEFF' + [header, ...rows].join('\r\n')

    const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    const date = new Date().toISOString().slice(0, 10)

    link.href = url
    link.download = `hotelflow-reservations-${date}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
}

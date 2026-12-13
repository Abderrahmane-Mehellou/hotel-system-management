export function getPageTitle(pathname) {
    switch (pathname) {
        case '/':
            return 'navigation.dashboard'
        case '/settings':
            return 'navigation.settings'
        case '/geusts':
            return 'navigation.guests'
        case '/rooms':
            return 'navigation.rooms'
        case '/reservations':
            return 'navigation.reservations'
        case '/calendar':
            return 'navigation.calendar'
        case '/staff':
            return 'navigation.staff'
        case '/housekeeping':
            return 'navigation.housekeeping'
        case '/notifications':
            return 'navigation.notifications'
        case '/payments':
            return 'navigation.payments'
        case '/reports':
            return 'navigation.reports'
        default:
            return ''
    }
}

export function formatTypeId(typeId) {
    switch (typeId) {
        case 'national_id':
            return 'National ID'
        case 'passport':
            return 'Passport'
        case 'driver_license':
            return 'Driver License'
        default:
            return typeId
    }
}

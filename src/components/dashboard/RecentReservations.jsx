import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ReservationsHeader from './ReservationsHeader'
import ReservationsItem from './ReservationsItem'

const reservations = [
    {
        initials: 'SL',
        name: 'Sophia Laurent',
        room: '206',
        roomType: 'Suite',
        checkIn: '2026-09-06',
        checkOut: '2026-09-12',
        status: 'Checked In',
        amount: 2310,
    },
    {
        initials: 'JM',
        name: 'James Mitchell',
        room: '102',
        roomType: 'Standard',
        checkIn: '2026-09-07',
        checkOut: '2026-09-10',
        status: 'Checked In',
        amount: 396,
    },
    {
        initials: 'MR',
        name: 'Maria Rodriguez',
        room: '203',
        roomType: 'Deluxe',
        checkIn: '2026-09-05',
        checkOut: '2026-09-11',
        status: 'Checked In',
        amount: 1155,
    },
    {
        initials: 'AH',
        name: 'Ahmed Hassan',
        room: '106',
        roomType: 'Junior',
        checkIn: '2026-09-08',
        checkOut: '2026-09-13',
        status: 'Checked In',
        amount: 1210,
    },
    {
        initials: 'CM',
        name: 'Carlos Mendez',
        room: '301',
        roomType: 'Deluxe',
        checkIn: '2026-09-04',
        checkOut: '2026-09-09',
        status: 'Checked In',
        amount: 1072,
    },
    {
        initials: 'YT',
        name: 'Yuki Tanaka',
        room: '104',
        roomType: 'Deluxe',
        checkIn: '2026-09-09',
        checkOut: '2026-09-14',
        status: 'Confirmed',
        amount: 825,
    },
    {
        initials: 'SJ',
        name: 'Sarah Johnson',
        room: '205',
        roomType: 'Junior',
        checkIn: '2026-09-10',
        checkOut: '2026-09-15',
        status: 'Confirmed',
        amount: 1210,
    },
    {
        initials: 'LW',
        name: 'Liang Wei',
        room: '304',
        roomType: 'Presidential',
        checkIn: '2026-09-11',
        checkOut: '2026-09-14',
        status: 'Confirmed',
        amount: 2244,
    },
]

function RecentReservations() {
    return (
        <div className="bg-card col-span-2 rounded-2xl shadow-lg">
            <div className="flex flex-row justify-between items-center border-b border-border w-full p-[2%]">
                <h2 className="text-lg font-semibold text-card-foreground">
                    Recent Reservations
                </h2>
                <NavLink
                    to="/reservations"
                    className="flex flex-row gap-2 hover:bg-background px-3 py-2 rounded-2xl text-primary"
                >
                    View all
                    <ArrowRight />{' '}
                </NavLink>
            </div>
            <div>
                <ReservationsHeader />
                {reservations.map((item) => (
                    <ReservationsItem item={item} />
                ))}
            </div>
        </div>
    )
}

export default RecentReservations

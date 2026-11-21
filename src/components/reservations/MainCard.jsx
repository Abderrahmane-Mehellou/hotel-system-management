import { useEffect, useState } from 'react'
import Pagination from '../common/Pagination'
import Row from './Row'
import TableHeader from './TableHeader'
import { Rat } from 'lucide-react'
import ReservationDetails from './ReservationDetails'

const reservations = [
    {
        id: 'RES-2026-0891',
        initials: 'SL',
        name: 'Sophia Laurent',
        room: '206',
        roomType: 'Suite',
        checkIn: '2026-09-06',
        checkOut: '2026-09-12',
        guests: 2,
        status: 'Checked In',
        paymentStatus: 'Paid',
        amount: 2310,
    },
    {
        id: 'RES-2026-0892',
        initials: 'JM',
        name: 'James Mitchell',
        room: '102',
        roomType: 'Standard',
        checkIn: '2026-09-07',
        checkOut: '2026-09-10',
        guests: 1,
        status: 'Checked In',
        paymentStatus: 'Paid',
        amount: 396,
    },
    {
        id: 'RES-2026-0893',
        initials: 'MR',
        name: 'Maria Rodriguez',
        room: '203',
        roomType: 'Deluxe',
        checkIn: '2026-09-05',
        checkOut: '2026-09-11',
        guests: 2,
        status: 'Checked In',
        paymentStatus: 'Paid',
        amount: 1155,
    },
    {
        id: 'RES-2026-0894',
        initials: 'AH',
        name: 'Ahmed Hassan',
        room: '106',
        roomType: 'Junior',
        checkIn: '2026-09-08',
        checkOut: '2026-09-13',
        guests: 3,
        status: 'Checked In',
        paymentStatus: 'Paid',
        amount: 1210,
    },
    {
        id: 'RES-2026-0895',
        initials: 'CM',
        name: 'Carlos Mendez',
        room: '301',
        roomType: 'Deluxe',
        checkIn: '2026-09-04',
        checkOut: '2026-09-09',
        guests: 2,
        status: 'Checked In',
        paymentStatus: 'Paid',
        amount: 1072,
    },
    {
        id: 'RES-2026-0896',
        initials: 'YT',
        name: 'Yuki Tanaka',
        room: '104',
        roomType: 'Deluxe',
        checkIn: '2026-09-09',
        checkOut: '2026-09-14',
        guests: 1,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        amount: 825,
    },
    {
        id: 'RES-2026-0897',
        initials: 'SJ',
        name: 'Sarah Johnson',
        room: '205',
        roomType: 'Junior',
        checkIn: '2026-09-10',
        checkOut: '2026-09-15',
        guests: 2,
        status: 'Confirmed',
        paymentStatus: 'Pending',
        amount: 1210,
    },
    {
        id: 'RES-2026-0898',
        initials: 'LW',
        name: 'Liang Wei',
        room: '304',
        roomType: 'Presidential',
        checkIn: '2026-09-11',
        checkOut: '2026-09-14',
        guests: 4,
        status: 'Confirmed',
        paymentStatus: 'Pending',
        amount: 2244,
    },
    {
        id: 'RES-2026-0899',
        initials: 'EW',
        name: 'Emma Wilson',
        room: '105',
        roomType: 'Standard',
        checkIn: '2026-08-30',
        checkOut: '2026-09-05',
        guests: 1,
        status: 'Checked Out',
        paymentStatus: 'Paid',
        amount: 594,
    },
    {
        id: 'RES-2026-0900',
        initials: 'AK',
        name: 'Anna Kowalski',
        room: '201',
        roomType: 'Standard',
        checkIn: '2026-08-28',
        checkOut: '2026-09-02',
        guests: 2,
        status: 'Checked Out',
        paymentStatus: 'Paid',
        amount: 660,
    },
    {
        id: 'RES-2026-0901',
        initials: 'DP',
        name: 'David Park',
        room: '302',
        roomType: 'Deluxe',
        checkIn: '2026-09-12',
        checkOut: '2026-09-16',
        guests: 2,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        amount: 1072,
    },
    {
        id: 'RES-2026-0902',
        initials: 'NB',
        name: 'Nadia Benali',
        room: '103',
        roomType: 'Standard',
        checkIn: '2026-09-13',
        checkOut: '2026-09-15',
        guests: 1,
        status: 'Confirmed',
        paymentStatus: 'Pending',
        amount: 264,
    },
    {
        id: 'RES-2026-0903',
        initials: 'TM',
        name: 'Thabo Molefe',
        room: '204',
        roomType: 'Deluxe',
        checkIn: '2026-09-02',
        checkOut: '2026-09-06',
        guests: 3,
        status: 'Checked Out',
        paymentStatus: 'Paid',
        amount: 715,
    },
    {
        id: 'RES-2026-0904',
        initials: 'IF',
        name: 'Isabelle Fontaine',
        room: '303',
        roomType: 'Deluxe',
        checkIn: '2026-09-14',
        checkOut: '2026-09-18',
        guests: 2,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        amount: 1072,
    },
    {
        id: 'RES-2026-0905',
        initials: 'RS',
        name: 'Ravi Shah',
        room: '101',
        roomType: 'Standard',
        checkIn: '2026-09-01',
        checkOut: '2026-09-03',
        guests: 1,
        status: 'Canceled',
        paymentStatus: 'Refunded',
        amount: 264,
    },
    {
        id: 'RES-2026-0906',
        initials: 'OB',
        name: 'Olga Bondarenko',
        room: '206',
        roomType: 'Suite',
        checkIn: '2026-09-15',
        checkOut: '2026-09-17',
        guests: 2,
        status: 'No Show',
        paymentStatus: 'Pending',
        amount: 770,
    },
]

const STATUS_TO_FILTER = {
    'Checked In': 'checked-in',
    Confirmed: 'confirmed',
    'Checked Out': 'checked-out',
    Canceled: 'canceled',
    'No Show': 'noShow',
}

const PAGE_SIZE = 8

function MainCard({ query, status }) {
    const [currentPage, setCurrentPage] = useState(1)
    const [showReservationDetail, setShowReservationDetail] = useState(false)
    const [itemToHandle, setItemToHandle] = useState({})

    const filteredReservations = reservations.filter((item) => {
        const matchesFilter =
            status === 'all' || STATUS_TO_FILTER[item.status] === status
        const q = query.trim().toLowerCase()
        const matchesQuery =
            q === '' ||
            item.name.toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q) ||
            item.room.toLowerCase().includes(q)
        return matchesFilter && matchesQuery
    })

    // reset to page 1 whenever the filtered result set changes shape
    useEffect(() => {
        setCurrentPage(1)
    }, [query, status])

    const displayedReservations = filteredReservations.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    )

    const displayReservationDetails = (item) => {
        setShowReservationDetail(true)
        setItemToHandle(item)
    }

    return (
        <div className="relative rounded-xl border border-border bg-card shadow-lg">
            <TableHeader />
            {displayedReservations.length > 0 ? (
                displayedReservations.map((item) => (
                    <Row
                        key={item.id}
                        item={item}
                        onView={displayReservationDetails}
                    />
                ))
            ) : (
                <div className="flex flex-col justify-center items-center p-8">
                    <Rat
                        color="black"
                        size={70}
                    />
                    <p className="p-10 text-center text-sm text-muted-foreground">
                        No reservations match your search or filter.
                    </p>
                </div>
            )}
            <Pagination
                currentPage={currentPage}
                itemsPerPage={PAGE_SIZE}
                totalItems={filteredReservations.length}
                onPageChange={setCurrentPage}
            />
            {showReservationDetail && (
                <ReservationDetails
                    item={itemToHandle}
                    onClose={setShowReservationDetail}
                />
            )}
        </div>
    )
}

export default MainCard

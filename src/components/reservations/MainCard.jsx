import { useEffect, useMemo, useState } from 'react'
import { Rat } from 'lucide-react'

import Pagination from '../common/Pagination'
import Row from './Row'
import TableHeader from './TableHeader'
import ReservationDetails from './ReservationDetails'

import useReservations from '../../hooks/reservations/useReservations'
import { mapReservation } from '../../utils/reservationMapper'

const PAGE_SIZE = 8

function MainCard({ query, status, onTotalChange, onNewReservation }) {
    const [currentPage, setCurrentPage] = useState(1)
    const [showReservationDetail, setShowReservationDetail] = useState(false)
    const [itemToHandle, setItemToHandle] = useState(null)

    const { data, isLoading, isError, error, isFetching } = useReservations({
        page: currentPage,
        status,
    })

    const reservations = useMemo(
        () => (data?.data?.reservations ?? []).map(mapReservation),
        [data]
    )

    const totalItems = data?.pagination?.total ?? 0
    const totalPages = data?.pagination?.totalPages ?? 1

    useEffect(() => {
        setCurrentPage(1)
    }, [query, status])

    useEffect(() => {
        onTotalChange?.(totalItems)
    }, [totalItems, onTotalChange])

    // Search currently applies to the records loaded on this page.
    const displayedReservations = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase()

        if (!normalizedQuery) return reservations

        return reservations.filter((item) =>
            [item.name, item.reference, item.room].some((value) =>
                value.toLowerCase().includes(normalizedQuery)
            )
        )
    }, [reservations, query])

    const displayReservationDetails = (item) => {
        setItemToHandle(item)
        setShowReservationDetail(true)
    }

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page)
        }
    }

    return (
        <div className="relative rounded-xl border border-border bg-card shadow-lg">
            <TableHeader />

            {isLoading ? (
                <div className="p-10 text-center text-sm text-muted-foreground">
                    Loading reservations...
                </div>
            ) : isError ? (
                <div className="p-10 text-center text-sm text-destructive">
                    {error?.response?.data?.message ||
                        'Failed to load reservations.'}
                </div>
            ) : displayedReservations.length > 0 ? (
                <>
                    {isFetching && (
                        <div className="px-5 py-2 text-xs text-muted-foreground">
                            Updating reservations...
                        </div>
                    )}

                    {displayedReservations.map((item) => (
                        <Row
                            key={item.id}
                            item={item}
                            onView={displayReservationDetails}
                        />
                    ))}
                </>
            ) : (
                <div className="flex flex-col items-center justify-center p-8">
                    <Rat
                        color="currentColor"
                        size={70}
                    />
                    <p className="p-10 text-center text-sm text-muted-foreground">
                        No reservations match your search or filter.
                    </p>
                </div>
            )}

            {!isLoading && !isError && (
                <Pagination
                    currentPage={currentPage}
                    itemsPerPage={PAGE_SIZE}
                    totalItems={totalItems}
                    onPageChange={handlePageChange}
                />
            )}

            {showReservationDetail && itemToHandle && (
                <ReservationDetails
                    item={itemToHandle}
                    onClose={setShowReservationDetail}
                />
            )}
        </div>
    )
}

export default MainCard

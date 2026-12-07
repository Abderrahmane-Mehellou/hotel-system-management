import { useState } from 'react'

import Header from '../components/reservations/Header'
import MainContent from '../components/reservations/MainContent'
import NewReservation from '../components/reservations/NewReservation'

import { getReservations } from '../services/reservationService'
import { mapReservation } from '../utils/reservationMapper'
import { exportReservationsToCSV } from '../utils/exportReservations'

function Reservations() {
    const [totalReservations, setTotalReservations] = useState(0)
    const [showNewReservation, setShowNewReservation] = useState(false)
    const [status, setStatus] = useState('all')
    const [isExporting, setIsExporting] = useState(false)

    const handleTotalChange = (total) => {
        setTotalReservations(total)
    }

    const handleExport = async () => {
        try {
            setIsExporting(true)

            const firstPage = await getReservations({
                page: 1,
                limit: 8,
                status,
            })

            const allReservations = [...(firstPage?.data?.reservations ?? [])]

            const totalPages = firstPage?.pagination?.totalPages ?? 1

            for (let page = 2; page <= totalPages; page += 1) {
                const pageData = await getReservations({
                    page,
                    limit: 8,
                    status,
                })

                allReservations.push(...(pageData?.data?.reservations ?? []))
            }

            const mappedReservations = allReservations.map(mapReservation)

            exportReservationsToCSV(mappedReservations)
        } catch (error) {
            console.error('Reservation export failed:', error)

            window.alert(
                error?.response?.data?.message ||
                    error?.message ||
                    'Failed to export reservations.'
            )
        } finally {
            setIsExporting(false)
        }
    }

    return (
        <div className="flex min-h-0 w-full flex-col bg-background">
            <Header
                totalReservations={totalReservations}
                onNewReservation={() => setShowNewReservation(true)}
                onExport={handleExport}
                isExporting={isExporting}
            />

            <MainContent
                status={status}
                onFilterChange={setStatus}
                onTotalChange={handleTotalChange}
            />

            {showNewReservation && (
                <NewReservation onClose={() => setShowNewReservation(false)} />
            )}
        </div>
    )
}

export default Reservations

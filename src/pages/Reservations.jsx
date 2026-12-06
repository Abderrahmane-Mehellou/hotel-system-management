import { useCallback, useState } from 'react'

import Header from '../components/reservations/Header'
import MainContent from '../components/reservations/MainContent'
import NewReservation from '../components/reservations/NewReservation'

function Reservations() {
    const [totalReservations, setTotalReservations] = useState(0)
    const [showNewReservation, setShowNewReservation] = useState(false)

    const handleTotalChange = useCallback((total) => {
        setTotalReservations(total)
    }, [])

    return (
        <div className="flex min-h-0 w-full flex-col bg-background">
            <Header
                totalReservations={totalReservations}
                onNewReservation={() => setShowNewReservation(true)}
            />

            <MainContent onTotalChange={handleTotalChange} />

            {showNewReservation && (
                <NewReservation onClose={() => setShowNewReservation(false)} />
            )}
        </div>
    )
}

export default Reservations

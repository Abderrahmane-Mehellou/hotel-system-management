import { useCallback, useState } from 'react'

import Header from '../components/reservations/Header'
import MainContent from '../components/reservations/MainContent'

function Reservations() {
    const [totalReservations, setTotalReservations] = useState(0)

    const handleTotalChange = useCallback((total) => {
        setTotalReservations(total)
    }, [])

    return (
        <div className="flex min-h-0 w-full flex-col bg-background">
            <Header totalReservations={totalReservations} />

            <MainContent onTotalChange={handleTotalChange} />
        </div>
    )
}

export default Reservations

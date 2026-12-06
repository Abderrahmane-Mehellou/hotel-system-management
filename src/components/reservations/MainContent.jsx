import { useState } from 'react'

import ControlCenter from './ControlCenter'
import MainCard from './MainCard'

function MainContent({ onTotalChange, onNewReservation }) {
    const [query, setQuery] = useState('')
    const [status, setStatus] = useState('all')

    return (
        <div className="flex flex-col gap-7 px-[5%]">
            <ControlCenter
                onSearchChange={setQuery}
                onFilterChange={setStatus}
            />

            <MainCard
                query={query}
                status={status}
                onTotalChange={onTotalChange}
                onNewReservation={onNewReservation}
            />
        </div>
    )
}

export default MainContent

import { useState } from 'react'

import ControlCenter from './ControlCenter'
import MainCard from './MainCard'

function MainContent({ status, onFilterChange, onTotalChange }) {
    const [query, setQuery] = useState('')

    return (
        <div className="flex flex-col gap-7 px-[5%]">
            <ControlCenter
                onSearchChange={setQuery}
                onFilterChange={onFilterChange}
            />

            <MainCard
                query={query}
                status={status}
                onTotalChange={onTotalChange}
            />
        </div>
    )
}

export default MainContent

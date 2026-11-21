import { createContext } from 'react'

export const reservationsContext = createContext()

function ReservationsProvider() {
    return <reservationsContext.Provider></reservationsContext.Provider>
}

export default ReservationsProvider

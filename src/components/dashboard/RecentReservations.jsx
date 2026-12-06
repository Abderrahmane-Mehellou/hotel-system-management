import { NavLink } from 'react-router-dom'
import { ArrowRight, CalendarDays } from 'lucide-react'
import ReservationsHeader from './ReservationsHeader'
import ReservationsItem from './ReservationsItem'

function RecentReservations({ data }) {
    const reservations = data?.reservations?.recent ?? []

    return (
        <div className="bg-card col-span-2 rounded-2xl shadow-lg">
            <div className="flex flex-row justify-between items-center border-b border-border w-full p-[2%]">
                <h2 className="text-lg font-semibold text-card-foreground">
                    Recent Reservations
                </h2>

                <NavLink
                    to="/reservations"
                    className="flex flex-row items-center gap-2 hover:bg-background px-3 py-2 rounded-2xl text-primary"
                >
                    View all
                    <ArrowRight size={18} />
                </NavLink>
            </div>

            {reservations.length > 0 ? (
                <div>
                    <ReservationsHeader />

                    {reservations.map((reservation) => (
                        <ReservationsItem
                            key={reservation.id}
                            item={reservation}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                    <CalendarDays
                        size={36}
                        className="text-muted-foreground mb-3"
                    />

                    <h3 className="font-semibold text-card-foreground mb-1">
                        No reservations yet
                    </h3>

                    <p className="text-sm text-muted-foreground max-w-xs">
                        Reservations will appear here once guests start booking
                        rooms at your hotel.
                    </p>
                </div>
            )}
        </div>
    )
}

export default RecentReservations

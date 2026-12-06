import { Plus, ArrowDownToLine } from 'lucide-react'

function Header({ totalReservations = 0, onNewReservation }) {
    return (
        <header className="flex flex-row justify-between w-full px-[5%] py-6 sm:py-8">
            <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-foreground">
                    Reservations
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                    {totalReservations} total reservations
                </p>
            </div>

            <div className="flex flex-row items-center gap-5">
                <button
                    type="button"
                    className="flex flex-row gap-2 border border-border py-3 px-5 rounded-2xl bg-secondary text-secondary-foreground cursor-pointer"
                >
                    <ArrowDownToLine /> Export
                </button>

                <button
                    type="button"
                    onClick={onNewReservation}
                    className="flex flex-row gap-2 border border-border py-3 px-5 rounded-2xl bg-primary text-primary-foreground cursor-pointer"
                >
                    <Plus /> New Reservation
                </button>
            </div>
        </header>
    )
}

export default Header

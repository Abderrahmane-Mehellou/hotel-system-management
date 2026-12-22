import { Plus, ArrowDownToLine } from 'lucide-react'

function Header({
    onNewReservation,
    onExport,
    isExporting = false,
    hasUnassignedRooms = false,
}) {
    return (
        <header className="flex w-full flex-col gap-5 py-6 sm:py-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Calendar
                    </h1>

                    <p className="text-sm text-muted-foreground sm:text-base">
                        Room availability & reservations timeline
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={onExport}
                        disabled={isExporting}
                        className="flex items-center gap-2 rounded-2xl border border-border bg-secondary px-4 py-3 text-secondary-foreground transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ArrowDownToLine size={18} />
                        {isExporting ? 'Exporting...' : 'Export'}
                    </button>

                    <button
                        type="button"
                        onClick={onNewReservation}
                        className="flex items-center gap-2 rounded-2xl border border-border bg-primary px-4 py-3 text-primary-foreground transition hover:opacity-90"
                    >
                        <Plus size={18} />
                        New Reservation
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header

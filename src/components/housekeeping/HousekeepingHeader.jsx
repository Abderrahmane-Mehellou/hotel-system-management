import { RefreshCw } from 'lucide-react'

function HousekeepingHeader({
    onRefreshStatus,
    rooms = [],
    isRefreshing = false,
}) {
    const attentionCount = rooms.filter(
        (room) =>
            room.housekeepingStatus === 'dirty' ||
            room.housekeepingStatus === 'cleaning'
    ).length

    return (
        <header className="flex w-full flex-col gap-5 px-[2.2%] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                    Housekeeping
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    {attentionCount} rooms need attention
                </p>
            </div>

            <button
                type="button"
                onClick={onRefreshStatus}
                disabled={isRefreshing}
                className="flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-[#B08540] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#987137] disabled:cursor-not-allowed disabled:opacity-60"
            >
                <RefreshCw
                    size={17}
                    className={isRefreshing ? 'animate-spin' : ''}
                />

                {isRefreshing ? 'Refreshing...' : 'Refresh Status'}
            </button>
        </header>
    )
}

export default HousekeepingHeader

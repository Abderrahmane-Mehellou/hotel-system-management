import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import ActivitySection from './ActivitySection'

function TodayActivity({ data }) {
    const arrivals = data?.reservations?.todayArrivals ?? []
    const departures = data?.reservations?.todayDepartures ?? []

    return (
        <div className="col-span-1 bg-card shadow-lg rounded-2xl">
            <h2 className="p-5 text-sm font-semibold text-card-foreground border-b border-border">
                Today's Activity
            </h2>

            <ActivitySection
                label="Arrivals"
                array={arrivals}
                icon={ArrowDownToLine}
                type="arrival"
            />

            <ActivitySection
                label="Departures"
                array={departures}
                icon={ArrowUpFromLine}
                type="departure"
            />
        </div>
    )
}

export default TodayActivity

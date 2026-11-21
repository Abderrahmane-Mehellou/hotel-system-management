import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import ActivitySection from './ActivitySection'
import Row from './Row'

const arrivals = [
    {
        initials: 'SL',
        name: 'Sophia Laurent',
        room: 'Room 206',
        status: 'Checked In',
    },
    {
        initials: 'JM',
        name: 'James Mitchell',
        room: 'Room 102',
        status: 'Checked In',
    },
    {
        initials: 'MR',
        name: 'Maria Rodriguez',
        room: 'Room 203',
        status: 'Checked In',
    },
    {
        initials: 'AH',
        name: 'Ahmed Hassan',
        room: 'Room 106',
        status: 'Checked In',
    },
]

const departures = [
    {
        initials: 'EW',
        name: 'Emma Wilson',
        room: 'Room 105',
        status: 'Checked Out',
    },
    {
        initials: 'LW',
        name: 'Liang Wei',
        room: 'Room 206',
        status: 'Checked Out',
    },
    {
        initials: 'SL',
        name: 'Sophia Laurent',
        room: 'Room 303',
        status: 'Checked Out',
    },
]

function TodayActivity() {
    return (
        <div className="col-span-1 bg-card shadow-lg rounded-2xl">
            <h2 className="text-lg font-semibold text-card-foreground border-b border-border p-[5%]">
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

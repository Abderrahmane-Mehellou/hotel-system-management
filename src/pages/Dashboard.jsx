import Header from '../components/dashboard/Header'
import {
    Bell,
    ExternalLink,
    BedDoubleIcon,
    Calendar,
    Broom,
} from 'lucide-react'
import StatsCard from '../components/dashboard/StatsCard'
import OverviewChart from '../components/dashboard/OverviewChart'
import RoomStatus from '../components/dashboard/RoomStatus'
import TodayAcivity from '../components/dashboard/TodayAcivity'
import RecentReservations from '../components/dashboard/RecentReservations'

const stats = [
    {
        Icon: Bell,
        title: "Today's Arrivals",
        description: 'Guests expected to check in today',
        value: 12,
    },
    {
        Icon: ExternalLink,
        title: "Today's Departures",
        description: 'Guests expected to check out today',
        value: 8,
    },
    {
        Icon: BedDoubleIcon,
        title: 'Occupancy Rate',
        description: 'How full the hotel is',
        value: '78%',
    },
    {
        Icon: Calendar,
        title: 'Active Reservations',
        description: 'Current upcoming reservations',
        value: 146,
    },
    {
        Icon: Broom,
        title: 'Rooms to Clean',
        description: 'Rooms requiring housekeeping',
        value: 7,
    },
]

function Dashboard() {
    return (
        <div className="flex flex-col gap-7 w-full min-h-screen bg-background pb-5">
            <Header />
            <div className="flex flex-row items-center justify-between px-[5%]">
                {stats.map((item) => (
                    <StatsCard item={item} />
                ))}
            </div>
            <div className="grid grid-cols-3 px-[5%] gap-5">
                <OverviewChart />
                <RoomStatus />
                <TodayAcivity />
                <RecentReservations />
            </div>
        </div>
    )
}

export default Dashboard

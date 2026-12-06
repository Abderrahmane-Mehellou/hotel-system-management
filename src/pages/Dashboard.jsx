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

import useDashboard from '../hooks/dashboard/useDashboard'

function Dashboard() {
    const { data, isLoading, isError, error } = useDashboard()

    const stats = data
        ? [
              {
                  Icon: Bell,
                  title: "Today's Arrivals",
                  description: 'Guests expected to check in today',
                  value: data.reservations.todayCheckIns,
              },
              {
                  Icon: ExternalLink,
                  title: "Today's Departures",
                  description: 'Guests expected to check out today',
                  value: data.reservations.todayCheckOuts,
              },
              {
                  Icon: BedDoubleIcon,
                  title: 'Occupancy Rate',
                  description: 'How full the hotel is',
                  value: `${data.rooms.occupancyRate}%`,
              },
              {
                  Icon: Calendar,
                  title: 'Active Reservations',
                  description: 'Currently active reservations',
                  value: data.reservations.active,
              },
              {
                  Icon: Broom,
                  title: 'Rooms to Clean',
                  description: 'Rooms requiring housekeeping',
                  value: data.housekeeping.dirty,
              },
          ]
        : []

    return (
        <div className="flex flex-col gap-7 w-full min-h-screen bg-background pb-5">
            <Header />

            {isLoading && (
                <div className="px-[5%] text-sm text-muted-foreground">
                    Loading dashboard...
                </div>
            )}

            {isError && (
                <div className="mx-[5%] rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
                    Failed to load dashboard data: {error?.message}
                </div>
            )}

            {!isLoading && !isError && !data && (
                <div className="px-[5%] text-sm text-muted-foreground">
                    No dashboard data available.
                </div>
            )}

            {!isLoading && !isError && data && (
                <>
                    <div className="flex flex-row items-center justify-between px-[5%]">
                        {stats.map((item) => (
                            <StatsCard
                                key={item.title}
                                item={item}
                            />
                        ))}
                    </div>

                    <div className="grid grid-cols-3 px-[5%] gap-5">
                        <OverviewChart data={data} />
                        <RoomStatus data={data} />
                        <TodayAcivity data={data} />
                        <RecentReservations data={data} />
                    </div>
                </>
            )}
        </div>
    )
}

export default Dashboard

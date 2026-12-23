import HousekeepingHeader from '../components/housekeeping/HousekeepingHeader'
import HousekeepingStats from '../components/housekeeping/HousekeepingStats'

function Housekeeping() {
    return (
        <div className="flex items-center justify-center flex-row w-full h-full">
            <HousekeepingHeader />
            <HousekeepingStats />
        </div>
    )
}

export default Housekeeping

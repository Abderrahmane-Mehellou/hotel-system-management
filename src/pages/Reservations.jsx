import Header from '../components/reservations/Header'
import MainContent from '../components/reservations/MainContent'

function Reservations() {
    return (
        <div className="flex flex-col w-full min-h-auto bg-background">
            <Header />
            <MainContent />
        </div>
    )
}

export default Reservations

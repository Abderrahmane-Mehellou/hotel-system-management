import Header from "./Header"
import Sidebar from "./Sidebar"
import { Outlet } from "react-router-dom"

function AppLayout() {
    return (
        <div>
            <Sidebar />
            <main className="flex ml-70 mt-20 w-full h-full bg-background">
                <Header />
                <Outlet />
            </main>
        </div>
    )
}

export default AppLayout

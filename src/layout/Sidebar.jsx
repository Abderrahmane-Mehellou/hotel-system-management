import logo from '../assets/logo.png'
import {
    LayoutDashboard,
    CalendarDays,
    Calendar,
    BedDouble,
    UsersRound,
    UserRoundCog,
    Sparkles,
    CreditCard,
    LineChart,
    Settings,
    LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

function Sidebar() {
    return (
        <div className="fixed top-0 left-0 flex flex-col w-70 h-screen bg-background border-r border-border">
            {/* the top bar */}
            <NavLink
                to="/"
                className={`flex items-center p-4 border-b border-border ${({ isActive }) => (isActive ? 'bg-muted' : '')}`}
            >
                <img
                    src={logo}
                    alt="Logo"
                    className="w-15 h-15 mr-2"
                />
                <div>
                    <span className="text-lg text-foreground font-semibold font-serif">
                        Hotel Management
                    </span>
                    <br />
                    <span className="text-sm text-secondary-foreground">
                        Guemar, El-Oued
                    </span>
                </div>
            </NavLink>
            {/* the navigation menu */}
            <div className="flex flex-col p-4">
                {/* <a href="#" className="flex items-center p-2 mb-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"> */}
                <NavLink
                    to="/"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="ml-3">Dashboard</span>
                </NavLink>
                <NavLink
                    to="/reservations"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <CalendarDays className="w-5 h-5" />
                    <span className="ml-3">Reservations</span>
                </NavLink>
                <NavLink
                    to="/calendar"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <Calendar className="w-5 h-5" />
                    <span className="ml-3">Calander</span>
                </NavLink>
                <NavLink
                    to="/rooms"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <BedDouble className="w-5 h-5" />
                    <span className="ml-3">Rooms</span>
                </NavLink>
                <NavLink
                    to="/guests"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <UsersRound className="w-5 h-5" />
                    <span className="ml-3">Guests</span>
                </NavLink>
                <NavLink
                    to="/staff"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <UserRoundCog className="w-5 h-5" />
                    <span className="ml-3">Staff</span>
                </NavLink>
                <NavLink
                    to="/housekeeping"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <Sparkles className="w-5 h-5" />
                    <span className="ml-3">Housekeeping</span>
                </NavLink>
                <NavLink
                    to="/payments"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <CreditCard className="w-5 h-5" />
                    <span className="ml-3">Payments</span>
                </NavLink>
                <NavLink
                    to="reports"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <LineChart className="w-5 h-5" />
                    <span className="ml-3">Reports</span>
                </NavLink>
                <NavLink
                    to="settings"
                    className="flex items-center p-2 mb-2 text-sm font-medium text-foreground rounded-lg hover:bg-muted"
                >
                    <Settings className="w-5 h-5" />
                    <span className="ml-3">Settings</span>
                </NavLink>
            </div>
            {/* the footer */}
            <div className="flex items-center p-4 mt-auto border-t border-border">
                <LogOut className="w-5 h-5" />
                <span className="ml-3 text-sm font-medium text-foreground">
                    Logout
                </span>
            </div>
        </div>
    )
}

export default Sidebar

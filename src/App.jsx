import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import Dashboard from './pages/Dashboard'
import Reservations from './pages/Reservations'
import Calendar from './pages/Calendar'
import Rooms from './pages/Rooms'
import Guests from './pages/Guests'
import Staff from './pages/Staff'
import Housekeeping from './pages/Housekeeping'
import Payments from './pages/Payments'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

import SettingsProvider from './context/SettingsProvider'
import Notifications from './pages/Notifications'

export default function App() {
    return (
        <div className="">
            <SettingsProvider>
                <Routes>
                    <Route
                        path="/"
                        element={<AppLayout />}
                    >
                        <Route
                            index
                            element={<Dashboard />}
                        />
                        <Route
                            path="reservations"
                            element={<Reservations />}
                        />
                        <Route
                            path="calendar"
                            element={<Calendar />}
                        />
                        <Route
                            path="rooms"
                            element={<Rooms />}
                        />
                        <Route
                            path="guests"
                            element={<Guests />}
                        />
                        <Route
                            path="staff"
                            element={<Staff />}
                        />
                        <Route
                            path="housekeeping"
                            element={<Housekeeping />}
                        />
                        <Route
                            path="notifications"
                            element={<Notifications />}
                        />
                        <Route
                            path="payments"
                            element={<Payments />}
                        />
                        <Route
                            path="reports"
                            element={<Reports />}
                        />
                        <Route
                            path="settings"
                            element={<Settings />}
                        />
                    </Route>
                    <Route
                        path="*"
                        element={<NotFound />}
                    />
                </Routes>
            </SettingsProvider>
        </div>
    )
}

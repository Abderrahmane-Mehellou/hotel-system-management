import { Routes, Route } from 'react-router-dom'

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
import Notifications from './pages/Notifications'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import Login from './pages/Login'

import ProtectedRoute from './components/auth/ProtectedRoute'
import SettingsProvider from './context/SettingsProvider'
import Inventory from './pages/Inventory'

export default function App() {
    return (
        <SettingsProvider>
            <Routes>
                <Route
                    path="/login"
                    element={<Login />}
                />
                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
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
                        path="inventory"
                        element={<Inventory />}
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
    )
}

import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

function AppLayout() {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <div className="min-h-screen bg-background">
            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />

            <div
                className={`
                    min-h-screen
                    transition-all
                    duration-300
                    ease-in-out
                    desktop:ms-[15%]
                    desktop:w-[85%]

                    ${
                        collapsed
                            ? 'desktop:ms-[72px] desktop:w-[calc(100%-72px)]'
                            : ''
                    }
                `}
            >
                <Header collapsed={collapsed} />

                <main className="pt-20">
                    <Outlet context={{ collapsed }} />
                </main>
            </div>
        </div>
    )
}

export default AppLayout

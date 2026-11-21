import { NavLink } from 'react-router-dom'

function UserMenu({ userMenuRef }) {
    return (
        <div
            className="absolute top-20 end-4 w-40 bg-background border border-border rounded-lg shadow-lg"
            ref={userMenuRef}
        >
            <ul className="flex flex-col p-2">
                <li>
                    <NavLink
                        to="/settings"
                        className="w-full p-2 text-start rounded-lg text-secondary-foreground hover:bg-muted"
                    >
                        Profile
                    </NavLink>
                </li>
                <li>
                    <button
                        className="w-full p-2 text-start rounded-lg text-secondary-foreground hover:bg-muted border-t border-border"
                        // onClick={handleLogout}
                    >
                        Logout
                    </button>
                </li>
            </ul>
        </div>
    )
}

export default UserMenu

import { Search, SlidersHorizontal } from 'lucide-react'

function StaffToolbar({
    search,
    onSearchChange,
    role,
    onRoleChange,
    status,
    onStatusChange,
}) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
                <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search staff by name or email..."
                    className="h-10 w-full rounded-lg border border-border bg-card pl-10 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#B08540]"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <SlidersHorizontal
                    size={16}
                    className="text-muted-foreground"
                />

                <select
                    value={role}
                    onChange={(event) => onRoleChange(event.target.value)}
                    className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-[#B08540]"
                >
                    <option value="all">All Roles</option>
                    <option value="owner">Owner</option>
                    <option value="manager">Manager</option>
                    <option value="receptionist">Receptionist</option>
                    <option value="accountant">Accountant</option>
                    <option value="housekeeping">Housekeeping</option>
                </select>

                <select
                    value={status}
                    onChange={(event) => onStatusChange(event.target.value)}
                    className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-[#B08540]"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="invited">Invited</option>
                    <option value="suspended">Suspended</option>
                </select>
            </div>
        </div>
    )
}

export default StaffToolbar

import { UserPlus } from 'lucide-react'

function StaffHeader({ totalMembers = 0, onInvite }) {
    return (
        <header className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    Staff
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    {totalMembers} team members
                </p>
            </div>

            <button
                type="button"
                onClick={onInvite}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#B08540] px-4 text-sm font-medium text-white transition hover:bg-[#967035]"
            >
                <UserPlus size={16} />
                Invite Employee
            </button>
        </header>
    )
}

export default StaffHeader

import {
    X,
    Mail,
    Phone,
    ShieldCheck,
    CalendarDays,
    UserRound,
    CircleCheck,
    CirclePause,
} from 'lucide-react'

const ROLE_LABELS = {
    owner: 'Owner',
    manager: 'Manager',
    receptionist: 'Receptionist',
    accountant: 'Accountant',
    housekeeping: 'Housekeeping',
}

const STATUS_LABELS = {
    active: 'Active',
    invited: 'Invited',
    suspended: 'Suspended',
}

function StaffDetails({ member, isOpen, onClose }) {
    if (!isOpen || !member) return null

    const user = member.user ?? {}

    const fullName =
        `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() ||
        'Unknown Member'

    const joinedDate = member.joinedAt
        ? new Date(member.joinedAt).toLocaleDateString()
        : 'Not available'

    const isActive = member.status === 'active'

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
            <button
                type="button"
                aria-label="Close staff details"
                onClick={onClose}
                className="absolute inset-0 cursor-default"
            />

            <aside className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-border bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Staff Details
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Employee information and membership
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="flex flex-col items-center border-b border-border px-6 py-8">
                    {user.profileImage ? (
                        <img
                            src={user.profileImage}
                            alt={fullName}
                            className="size-20 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex size-20 items-center justify-center rounded-full bg-[#B08540]/15 text-xl font-semibold text-[#B08540]">
                            {`${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() ||
                                'U'}
                        </div>
                    )}

                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                        {fullName}
                    </h3>

                    <span className="mt-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                        {ROLE_LABELS[member.role] ?? member.role}
                    </span>

                    <span
                        className={`mt-2 inline-flex items-center gap-1.5 text-xs ${
                            isActive
                                ? 'text-emerald-500'
                                : 'text-muted-foreground'
                        }`}
                    >
                        {isActive ? (
                            <CircleCheck size={14} />
                        ) : (
                            <CirclePause size={14} />
                        )}
                        {STATUS_LABELS[member.status] ?? member.status}
                    </span>
                </div>

                <div className="space-y-6 p-6">
                    <section>
                        <h4 className="mb-4 text-sm font-semibold text-foreground">
                            Contact Information
                        </h4>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Mail
                                    size={17}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Email Address
                                    </p>
                                    <p className="mt-1 text-sm text-foreground">
                                        {user.email || 'Not available'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone
                                    size={17}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Phone Number
                                    </p>
                                    <p className="mt-1 text-sm text-foreground">
                                        {user.phone || 'Not available'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-border" />

                    <section>
                        <h4 className="mb-4 text-sm font-semibold text-foreground">
                            Membership Information
                        </h4>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <ShieldCheck
                                    size={17}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Role
                                    </p>
                                    <p className="mt-1 text-sm text-foreground">
                                        {ROLE_LABELS[member.role] ??
                                            member.role}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <CalendarDays
                                    size={17}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Joined At
                                    </p>
                                    <p className="mt-1 text-sm text-foreground">
                                        {joinedDate}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <UserRound
                                    size={17}
                                    className="text-muted-foreground"
                                />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Member ID
                                    </p>
                                    <p className="mt-1 break-all text-sm text-foreground">
                                        {member._id}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </aside>
        </div>
    )
}

export default StaffDetails

import { Mail, Phone } from 'lucide-react'

import StaffMemberActions from './StaffMemberActions'

const roleStyles = {
    owner: 'bg-amber-100 text-amber-700',
    manager: 'bg-blue-100 text-blue-700',
    receptionist: 'bg-emerald-100 text-emerald-700',
    housekeeping: 'bg-purple-100 text-purple-700',
    accountant: 'bg-cyan-100 text-cyan-700',
}

const statusStyles = {
    active: 'bg-emerald-500',
    invited: 'bg-amber-500',
    suspended: 'bg-red-500',
}

function StaffMemberCard({ member, onActions }) {
    const user = member.user ?? {}

    const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()
    const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`

    return (
        <article className="rounded-xl border border-border bg-card p-5 transition hover:border-[#B08540]/50">
            <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center overflow-hidden rounded-xl bg-slate-700 text-sm font-semibold text-white">
                    {user.profileImage ? (
                        <img
                            src={user.profileImage}
                            alt={fullName}
                            className="size-full object-cover"
                        />
                    ) : (
                        initials.toUpperCase()
                    )}
                </div>

                <span className="flex items-center gap-1.5 text-xs capitalize text-muted-foreground">
                    <span
                        className={`size-2 rounded-full ${
                            statusStyles[member.status] ?? 'bg-gray-400'
                        }`}
                    />
                    {member.status}
                </span>
            </div>

            <div className="mt-4">
                <h3 className="font-semibold text-foreground">
                    {fullName || 'Unnamed Member'}
                </h3>

                <span
                    className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-xs font-medium capitalize ${
                        roleStyles[member.role] ??
                        'bg-secondary text-secondary-foreground'
                    }`}
                >
                    {member.role}
                </span>
            </div>

            <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                <p className="flex items-center gap-2 break-all">
                    <Mail size={13} />
                    {user.email || 'No email'}
                </p>

                <p className="flex items-center gap-2">
                    <Phone size={13} />
                    {user.phone || 'No phone'}
                </p>
            </div>

            <div className="mt-4 flex items-center justify-end border-t border-border pt-3">
                <StaffMemberActions
                    member={member}
                    onAction={onActions}
                />
            </div>
        </article>
    )
}

export default StaffMemberCard

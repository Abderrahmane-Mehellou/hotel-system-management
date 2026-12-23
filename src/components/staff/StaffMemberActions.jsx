import { useState } from 'react'
import {
    MoreHorizontal,
    Eye,
    Pencil,
    UserX,
    UserCheck,
    Trash2,
} from 'lucide-react'

function StaffMemberActions({ member, onAction }) {
    const [isOpen, setIsOpen] = useState(false)

    const isActive = member.status === 'active'

    const actions = [
        {
            label: 'View Details',
            icon: Eye,
            action: 'view',
        },
        {
            label: 'Change Role',
            icon: Pencil,
            action: 'edit',
        },
        {
            label: isActive ? 'Suspend Member' : 'Activate Member',
            icon: isActive ? UserX : UserCheck,
            action: 'toggle-status',
        },
        {
            label: 'Remove from Hotel',
            icon: Trash2,
            action: 'remove',
            danger: true,
        },
    ]

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                aria-label="Member actions"
                aria-expanded={isOpen}
                className="rounded-md p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
                <MoreHorizontal size={18} />
            </button>

            {isOpen && (
                <>
                    <button
                        type="button"
                        aria-label="Close actions menu"
                        className="fixed inset-0 z-10 cursor-default"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-lg border border-border bg-card p-1 shadow-xl">
                        {actions.map((item) => {
                            const Icon = item.icon

                            return (
                                <button
                                    key={item.action}
                                    type="button"
                                    onClick={() => {
                                        setIsOpen(false)
                                        onAction?.(item.action, member)
                                    }}
                                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition hover:bg-secondary ${
                                        item.danger
                                            ? 'text-red-500'
                                            : 'text-foreground'
                                    }`}
                                >
                                    <Icon size={15} />
                                    {item.label}
                                </button>
                            )
                        })}
                    </div>
                </>
            )}
        </div>
    )
}

export default StaffMemberActions

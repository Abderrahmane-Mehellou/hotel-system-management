import { useEffect, useState } from 'react'
import { X, ShieldCheck } from 'lucide-react'

const roles = [
    { value: 'manager', label: 'Manager' },
    { value: 'receptionist', label: 'Receptionist' },
    { value: 'accountant', label: 'Accountant' },
    { value: 'housekeeping', label: 'Housekeeping' },
]

function ChangeStaffRoleModal({
    member,
    isOpen,
    onClose,
    onSubmit,
    isPending = false,
}) {
    const [role, setRole] = useState(member?.role ?? '')

    useEffect(() => {
        if (isOpen) {
            setRole(member?.role ?? '')
        }
    }, [isOpen, member])

    if (!isOpen || !member) return null

    const user = member.user ?? {}
    const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()

    function handleSubmit(event) {
        event.preventDefault()

        if (!role || role === member.role) return

        onSubmit(role)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Change Staff Role
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Update the role assigned to this employee.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-lg border border-border bg-background p-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#B08540]/15 text-sm font-semibold text-[#B08540]">
                        {`${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                            {fullName || 'Unnamed Member'}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-5"
                >
                    <label
                        htmlFor="staff-role"
                        className="mb-2 block text-sm font-medium text-foreground"
                    >
                        New Role
                    </label>

                    <div className="relative">
                        <ShieldCheck
                            size={17}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <select
                            id="staff-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                            disabled={isPending}
                            className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm text-foreground outline-none focus:border-[#B08540]"
                        >
                            {roles.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mt-6 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="h-10 rounded-lg border border-border px-4 text-sm text-foreground transition hover:bg-secondary disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                isPending || !role || role === member.role
                            }
                            className="h-10 rounded-lg bg-[#B08540] px-4 text-sm font-medium text-white transition hover:bg-[#967035] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ChangeStaffRoleModal

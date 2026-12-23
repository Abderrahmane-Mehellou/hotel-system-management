import { useEffect, useState } from 'react'
import { X, UserPlus } from 'lucide-react'

const ROLES = [
    { value: 'manager', label: 'Manager' },
    { value: 'receptionist', label: 'Receptionist' },
    { value: 'accountant', label: 'Accountant' },
    { value: 'housekeeping', label: 'Housekeeping' },
]

function AddStaffModal({ isOpen, onClose, onSubmit, isPending = false }) {
    const [email, setEmail] = useState('')
    const [role, setRole] = useState('receptionist')

    useEffect(() => {
        if (isOpen) {
            setEmail('')
            setRole('receptionist')
        }
    }, [isOpen])

    if (!isOpen) return null

    function handleSubmit(event) {
        event.preventDefault()

        onSubmit({
            email: email.trim().toLowerCase(),
            role,
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[#B08540]/10 text-[#B08540]">
                            <UserPlus size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Add Staff Member
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Add an existing HotelFlow user to your hotel
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary disabled:opacity-50"
                    >
                        <X size={18} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                >
                    <div>
                        <label
                            htmlFor="staff-email"
                            className="mb-2 block text-sm font-medium text-foreground"
                        >
                            Employee Email
                        </label>

                        <input
                            id="staff-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="employee@example.com"
                            required
                            disabled={isPending}
                            className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#B08540]"
                        />

                        <p className="mt-2 text-xs text-muted-foreground">
                            The employee must already have a HotelFlow account.
                        </p>
                    </div>

                    <div>
                        <label
                            htmlFor="staff-role"
                            className="mb-2 block text-sm font-medium text-foreground"
                        >
                            Employee Role
                        </label>

                        <select
                            id="staff-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                            disabled={isPending}
                            className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#B08540]"
                        >
                            {ROLES.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-2 border-t border-border pt-4">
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
                            disabled={isPending || !email.trim()}
                            className="h-10 rounded-lg bg-[#B08540] px-4 text-sm font-medium text-white transition hover:bg-[#967035] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending ? 'Adding...' : 'Add Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddStaffModal

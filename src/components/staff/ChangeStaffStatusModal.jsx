import { useEffect, useState } from 'react'
import { X, AlertTriangle, UserCheck, UserX } from 'lucide-react'

function ChangeStaffStatusModal({
    member,
    isOpen,
    onClose,
    onConfirm,
    isPending = false,
}) {
    const [error, setError] = useState('')

    useEffect(() => {
        if (isOpen) setError('')
    }, [isOpen, member])

    if (!isOpen || !member) return null

    const isActive = member.status === 'active'
    const nextStatus = isActive ? 'suspended' : 'active'
    const user = member.user ?? {}
    const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div
                            className={`flex size-10 items-center justify-center rounded-full ${
                                isActive
                                    ? 'bg-red-500/10 text-red-500'
                                    : 'bg-emerald-500/10 text-emerald-500'
                            }`}
                        >
                            {isActive ? (
                                <UserX size={20} />
                            ) : (
                                <UserCheck size={20} />
                            )}
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                {isActive
                                    ? 'Suspend Member'
                                    : 'Activate Member'}
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Confirm membership status change
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="mt-5 rounded-lg border border-border bg-background p-4">
                    <p className="text-sm text-foreground">
                        Are you sure you want to{' '}
                        {isActive ? 'suspend' : 'activate'}{' '}
                        <span className="font-semibold">
                            {fullName || user.email || 'this member'}
                        </span>
                        ?
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground">
                        {isActive
                            ? 'This member will lose access to this hotel.'
                            : 'This member will regain access to this hotel.'}
                    </p>
                </div>

                {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        className="h-10 rounded-lg border border-border px-4 text-sm text-foreground hover:bg-secondary disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() => onConfirm(nextStatus)}
                        className={`h-10 rounded-lg px-4 text-sm font-medium text-white disabled:opacity-50 ${
                            isActive
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-emerald-600 hover:bg-emerald-700'
                        }`}
                    >
                        {isPending
                            ? 'Processing...'
                            : isActive
                              ? 'Suspend Member'
                              : 'Activate Member'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ChangeStaffStatusModal

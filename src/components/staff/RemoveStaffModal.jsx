import { X, UserMinus, AlertTriangle } from 'lucide-react'

function RemoveStaffModal({
    member,
    isOpen,
    onClose,
    onConfirm,
    isPending = false,
}) {
    if (!isOpen || !member) return null

    const user = member.user ?? {}
    const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                            <UserMinus size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground">
                                Remove Staff Member
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Confirm membership removal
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

                <div className="mt-5 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                    <div className="flex items-start gap-2">
                        <AlertTriangle
                            size={18}
                            className="mt-0.5 shrink-0 text-red-500"
                        />

                        <div>
                            <p className="text-sm text-foreground">
                                Are you sure you want to remove{' '}
                                <span className="font-semibold">
                                    {fullName || user.email || 'this member'}
                                </span>
                                ?
                            </p>

                            <p className="mt-2 text-xs text-muted-foreground">
                                This member will lose access to this hotel. This
                                action cannot be undone.
                            </p>
                        </div>
                    </div>
                </div>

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
                        onClick={onConfirm}
                        disabled={isPending}
                        className="h-10 rounded-lg bg-red-600 px-4 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
                    >
                        {isPending ? 'Removing...' : 'Remove Member'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RemoveStaffModal

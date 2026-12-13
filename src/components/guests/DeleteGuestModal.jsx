import { AlertTriangle, X, Trash2 } from 'lucide-react'

function DeleteGuestModal({
    isOpen,
    guest,
    onClose,
    onConfirm,
    isDeleting = false,
    error,
}) {
    if (!isOpen) return null

    const fullName = [guest?.firstName, guest?.lastName]
        .filter(Boolean)
        .join(' ')

    const isReservationConflict = error?.response?.status === 409

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-2xl border border-[#302C25] bg-[#191815] p-6 shadow-2xl">
                <div className="flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                        <AlertTriangle size={23} />
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isDeleting}
                        className="rounded-lg p-2 text-[#918777] transition hover:bg-[#302C25] hover:text-white disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <h2 className="mt-5 text-lg font-semibold text-[#F5F1E8]">
                    Delete Guest
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#B0A797]">
                    Are you sure you want to delete{' '}
                    <span className="font-semibold text-[#F5F1E8]">
                        {fullName || 'this guest'}
                    </span>
                    ? This action cannot be undone.
                </p>

                {error && (
                    <div className="mt-4 rounded-lg border border-red-900/60 bg-red-500/10 p-3 text-sm text-red-400">
                        {isReservationConflict
                            ? 'This guest cannot be deleted because they have reservation history.'
                            : error?.response?.data?.message ||
                              'Failed to delete guest. Please try again.'}
                    </div>
                )}

                <div className="mt-7 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isDeleting}
                        className="rounded-lg border border-[#39352D] px-4 py-2.5 text-sm font-medium text-[#C8BFAF] transition hover:bg-[#302C25] disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Trash2 size={15} />
                        {isDeleting ? 'Deleting...' : 'Delete Guest'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeleteGuestModal

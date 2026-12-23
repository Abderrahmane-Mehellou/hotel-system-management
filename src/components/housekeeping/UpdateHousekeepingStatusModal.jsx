import { useState } from 'react'
import { X, Check } from 'lucide-react'

const statuses = [
    { value: 'dirty', label: 'Dirty' },
    { value: 'cleaning', label: 'Cleaning' },
    { value: 'clean', label: 'Clean' },
    { value: 'inspected', label: 'Inspected' },
]

function UpdateHousekeepingStatusModal({ room, onClose, onSubmit, isLoading }) {
    const [status, setStatus] = useState(room?.housekeepingStatus || 'clean')

    if (!room) return null

    if (room.operationalStatus === 'maintenance') {
        return null
    }

    function handleSubmit(e) {
        e.preventDefault()

        if (status === room.housekeepingStatus) {
            onClose()
            return
        }

        onSubmit({
            roomId: room._id,
            housekeepingStatus: status,
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Update Housekeeping Status
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Room {room.roomNumber}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label
                        htmlFor="housekeeping-status"
                        className="mb-2 block text-sm font-medium text-foreground"
                    >
                        Housekeeping Status
                    </label>

                    <select
                        id="housekeeping-status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        disabled={isLoading}
                        className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-[#B08540]"
                    >
                        {statuses.map((item) => (
                            <option
                                key={item.value}
                                value={item.value}
                            >
                                {item.label}
                            </option>
                        ))}
                    </select>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex items-center gap-2 rounded-lg bg-[#B08540] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#987137] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Check size={16} />
                            {isLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UpdateHousekeepingStatusModal

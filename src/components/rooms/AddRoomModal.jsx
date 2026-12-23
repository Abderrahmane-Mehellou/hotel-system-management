import { useEffect, useState } from 'react'
import { X, BedDouble } from 'lucide-react'

const INITIAL_FORM = {
    roomNumber: '',
    roomType: '',
    floor: '',
    operationalStatus: 'ready',
    notes: '',
}

function AddRoomModal({
    isOpen,
    onClose,
    onSubmit,
    roomTypes = [],
    isPending = false,
    serverError = '',
}) {
    const [formData, setFormData] = useState(INITIAL_FORM)
    const [error, setError] = useState('')

    useEffect(() => {
        if (isOpen) {
            setFormData(INITIAL_FORM)
            setError('')
        }
    }, [isOpen])

    if (!isOpen) return null

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()
        setError('')

        if (!formData.roomNumber.trim()) {
            setError('Room number is required.')
            return
        }

        if (!formData.roomType) {
            setError('Please select a room type.')
            return
        }

        const payload = {
            roomNumber: formData.roomNumber.trim(),
            roomType: formData.roomType,
            operationalStatus: formData.operationalStatus,
            ...(formData.floor !== '' && {
                floor: Number(formData.floor),
            }),
            ...(formData.notes.trim() && {
                notes: formData.notes.trim(),
            }),
        }

        onSubmit(payload)
    }

    const inputClass =
        'w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-[#B08540]'

    const labelClass = 'mb-2 block text-sm font-medium text-foreground'

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B08540]/15 text-[#B08540]">
                            <BedDouble size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                Add New Room
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                Enter the room information below.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-5 px-6 py-6">
                        {(error || serverError) && (
                            <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500">
                                {error || serverError}
                            </p>
                        )}

                        <div>
                            <label className={labelClass}>Room Number *</label>

                            <input
                                name="roomNumber"
                                value={formData.roomNumber}
                                onChange={handleChange}
                                placeholder="e.g. 101"
                                maxLength={20}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Room Type *</label>

                            <select
                                name="roomType"
                                value={formData.roomType}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select room type</option>

                                {roomTypes.map((type) => (
                                    <option
                                        key={type._id}
                                        value={type._id}
                                    >
                                        {type.name}
                                    </option>
                                ))}
                            </select>

                            {roomTypes.length === 0 && (
                                <p className="mt-2 text-xs text-amber-500">
                                    No room types available.
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Floor</label>

                                <input
                                    type="number"
                                    name="floor"
                                    value={formData.floor}
                                    onChange={handleChange}
                                    placeholder="e.g. 1"
                                    step="1"
                                    min="0"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Operational Status
                                </label>

                                <select
                                    name="operationalStatus"
                                    value={formData.operationalStatus}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="ready">Ready</option>
                                    <option value="maintenance">
                                        Maintenance
                                    </option>
                                    <option value="out_of_service">
                                        Out of Service
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Notes</label>

                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Additional information..."
                                rows={3}
                                maxLength={500}
                                className={`${inputClass} resize-none`}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isPending || roomTypes.length === 0}
                            className="rounded-lg bg-[#B08540] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#967038] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending ? 'Adding...' : 'Add Room'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddRoomModal

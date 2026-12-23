import { useEffect, useState } from 'react'
import { X, BedDouble } from 'lucide-react'

const initialFormData = {
    name: '',
    description: '',
    adults: '2',
    children: '0',
    basePrice: '',
    currency: 'DZD',
}

function AddRoomTypeModal({
    isOpen,
    onClose,
    onSubmit,
    isPending = false,
    serverError = '',
}) {
    const [formData, setFormData] = useState(initialFormData)
    const [error, setError] = useState('')

    useEffect(() => {
        if (isOpen) {
            setFormData(initialFormData)
            setError('')
        }
    }, [isOpen])

    if (!isOpen) return null

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))

        setError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!formData.name.trim()) {
            setError('Room type name is required')
            return
        }

        if (Number(formData.adults) < 1) {
            setError('At least one adult is required')
            return
        }

        if (Number(formData.children) < 0) {
            setError('Children capacity cannot be negative')
            return
        }

        if (formData.basePrice === '' || Number(formData.basePrice) < 0) {
            setError('Please enter a valid base price')
            return
        }

        onSubmit({
            name: formData.name.trim(),
            description: formData.description.trim(),
            capacity: {
                adults: Number(formData.adults),
                children: Number(formData.children),
            },
            basePrice: Number(formData.basePrice),
            currency: formData.currency,
        })
    }

    const inputClass =
        'w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-[#B08540]'

    const labelClass = 'mb-1.5 block text-sm font-medium text-foreground'

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B08540]/10 text-[#B08540]">
                            <BedDouble size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                Add Room Type
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                Create a new room category
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
                        <div>
                            <label className={labelClass}>
                                Room Type Name *
                            </label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Deluxe Room"
                                className={inputClass}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe this room type..."
                                rows={3}
                                maxLength={1000}
                                className={`${inputClass} resize-none`}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Room Capacity</label>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 block text-xs text-muted-foreground">
                                        Adults *
                                    </label>
                                    <input
                                        type="number"
                                        name="adults"
                                        min="1"
                                        step="1"
                                        value={formData.adults}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs text-muted-foreground">
                                        Children
                                    </label>
                                    <input
                                        type="number"
                                        name="children"
                                        min="0"
                                        step="1"
                                        value={formData.children}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className={labelClass}>
                                    Base Price *
                                </label>
                                <input
                                    type="number"
                                    name="basePrice"
                                    min="0"
                                    step="0.01"
                                    value={formData.basePrice}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Currency</label>
                                <select
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="DZD">DZD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="USD">USD</option>
                                </select>
                            </div>
                        </div>

                        {(error || serverError) && (
                            <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500">
                                {error || serverError}
                            </p>
                        )}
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
                            disabled={isPending}
                            className="rounded-lg bg-[#B08540] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#987238] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending ? 'Creating...' : 'Create Room Type'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddRoomTypeModal

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const emptyForm = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    nationality: '',
    dateOfBirth: '',
    gender: '',
    idType: '',
    idNumber: '',
    address: {
        country: '',
        city: '',
        street: '',
    },
    notes: '',
}

function EditGuestModal({
    isOpen,
    guest,
    onClose,
    onSubmit,
    isSubmitting = false,
}) {
    const [form, setForm] = useState(emptyForm)

    useEffect(() => {
        if (!isOpen || !guest) return

        setForm({
            firstName: guest.firstName || '',
            lastName: guest.lastName || '',
            phone: guest.phone || '',
            email: guest.email || '',
            nationality: guest.nationality || '',
            dateOfBirth: guest.dateOfBirth
                ? new Date(guest.dateOfBirth).toISOString().split('T')[0]
                : '',
            gender: guest.gender || '',
            idType: guest.idType || '',
            idNumber: guest.idNumber || '',
            address: {
                country: guest.address?.country || '',
                city: guest.address?.city || '',
                street: guest.address?.street || '',
            },
            notes: guest.notes || '',
        })
    }, [isOpen, guest])

    if (!isOpen) return null

    function handleChange(event) {
        const { name, value } = event.target

        if (name.startsWith('address.')) {
            const field = name.split('.')[1]

            setForm((current) => ({
                ...current,
                address: {
                    ...current.address,
                    [field]: value,
                },
            }))
            return
        }

        setForm((current) => ({
            ...current,
            [name]: value,
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()
        onSubmit(form)
    }

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#302C25] bg-[#191815] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#302C25] px-6 py-5">
                    <div>
                        <h2 className="text-xl font-semibold text-[#F5F1E8]">
                            Edit Guest
                        </h2>
                        <p className="mt-1 text-sm text-[#82796B]">
                            Update the guest information below.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-lg p-2 text-[#918777] hover:bg-[#302C25] hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 p-6"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {[
                            {
                                name: 'firstName',
                                label: 'First Name',
                                required: true,
                            },
                            {
                                name: 'lastName',
                                label: 'Last Name',
                                required: true,
                            },
                            { name: 'phone', label: 'Phone', required: true },
                            { name: 'email', label: 'Email', type: 'email' },
                            { name: 'nationality', label: 'Nationality' },
                            {
                                name: 'dateOfBirth',
                                label: 'Date of Birth',
                                type: 'date',
                            },
                        ].map((field) => (
                            <label
                                key={field.name}
                                className="space-y-2"
                            >
                                <span className="text-sm text-[#C9BFAF]">
                                    {field.label}
                                    {field.required && ' *'}
                                </span>

                                <input
                                    name={field.name}
                                    type={field.type || 'text'}
                                    value={form[field.name]}
                                    onChange={handleChange}
                                    required={field.required}
                                    className="w-full rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                                />
                            </label>
                        ))}

                        <label className="space-y-2">
                            <span className="text-sm text-[#C9BFAF]">
                                Gender
                            </span>
                            <select
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                            >
                                <option value="">Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </label>

                        <label className="space-y-2">
                            <span className="text-sm text-[#C9BFAF]">
                                ID Type
                            </span>
                            <select
                                name="idType"
                                value={form.idType}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                            >
                                <option value="">Select ID type</option>
                                <option value="national_id">National ID</option>
                                <option value="passport">Passport</option>
                                <option value="driving_license">
                                    Driving License
                                </option>
                            </select>
                        </label>

                        <label className="space-y-2 sm:col-span-2">
                            <span className="text-sm text-[#C9BFAF]">
                                ID Number
                            </span>
                            <input
                                name="idNumber"
                                value={form.idNumber}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                            />
                        </label>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-[#E8DFCF]">
                            Address
                        </h3>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {[
                                { name: 'address.country', label: 'Country' },
                                { name: 'address.city', label: 'City' },
                                { name: 'address.street', label: 'Street' },
                            ].map((field) => (
                                <label
                                    key={field.name}
                                    className="space-y-2"
                                >
                                    <span className="text-sm text-[#C9BFAF]">
                                        {field.label}
                                    </span>

                                    <input
                                        name={field.name}
                                        value={
                                            form.address[
                                                field.name.split('.')[1]
                                            ]
                                        }
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <label className="block space-y-2">
                        <span className="text-sm text-[#C9BFAF]">Notes</span>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={3}
                            className="w-full resize-y rounded-lg border border-[#302C25] bg-[#11100E] px-3 py-2.5 text-sm text-[#F5F1E8] outline-none focus:border-[#B08540]"
                        />
                    </label>

                    <div className="flex justify-end gap-3 border-t border-[#302C25] pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="rounded-lg border border-[#302C25] px-4 py-2.5 text-sm text-[#C9BFAF] hover:bg-[#302C25] disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-lg bg-[#B08540] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#987137] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditGuestModal

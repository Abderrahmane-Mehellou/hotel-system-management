import {
    X,
    UserRound,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    CreditCard,
    Pencil,
    Trash2,
} from 'lucide-react'

import { formatTypeId } from '../../utils/helpers'

function GuestDetails({
    guest,
    isLoading,
    isError,
    onClose,
    onEdit,
    onDelete,
}) {
    const guestData = guest?.data?.guest ?? guest?.guest ?? guest

    const fullName = [guestData?.firstName, guestData?.lastName]
        .filter(Boolean)
        .join(' ')

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
            <button
                type="button"
                aria-label="Close guest details"
                onClick={onClose}
                className="absolute inset-0 cursor-default"
            />

            <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#302C25] bg-[#191815] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#302C25] px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-[#F5F1E8]">
                            Guest Details
                        </h2>
                        <p className="mt-1 text-xs text-[#918777]">
                            Guest profile and personal information
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-[#918777] transition hover:bg-[#302C25] hover:text-white"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {isLoading ? (
                        <p className="py-12 text-center text-sm text-[#918777]">
                            Loading guest details...
                        </p>
                    ) : isError || !guestData ? (
                        <p className="py-12 text-center text-sm text-red-400">
                            Failed to load guest details.
                        </p>
                    ) : (
                        <div className="space-y-7">
                            <div className="flex items-center gap-4">
                                <div className="flex size-16 items-center justify-center rounded-2xl bg-[#746F67] text-xl font-semibold text-white">
                                    {`${guestData.firstName?.[0] || ''}${guestData.lastName?.[0] || ''}`.toUpperCase() ||
                                        '?'}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-[#F5F1E8]">
                                        {fullName || 'Unnamed Guest'}
                                    </h3>
                                    <p className="mt-1 text-sm text-[#918777]">
                                        {guestData.nationality ||
                                            'Nationality not specified'}
                                    </p>
                                </div>
                            </div>

                            <section className="space-y-4">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B08A4A]">
                                    Personal Information
                                </h4>

                                <DetailItem
                                    icon={UserRound}
                                    label="Gender"
                                    value={guestData.gender}
                                />

                                <DetailItem
                                    icon={CalendarDays}
                                    label="Date of Birth"
                                    value={
                                        guestData.dateOfBirth
                                            ? new Date(
                                                  guestData.dateOfBirth
                                              ).toLocaleDateString()
                                            : null
                                    }
                                />

                                <DetailItem
                                    icon={UserRound}
                                    label="Nationality"
                                    value={guestData.nationality}
                                />
                            </section>

                            <section className="space-y-4">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B08A4A]">
                                    Contact Information
                                </h4>

                                <DetailItem
                                    icon={Mail}
                                    label="Email"
                                    value={guestData.email}
                                />

                                <DetailItem
                                    icon={Phone}
                                    label="Phone"
                                    value={guestData.phone}
                                />
                            </section>

                            <section className="space-y-4">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B08A4A]">
                                    Address
                                </h4>

                                <DetailItem
                                    icon={MapPin}
                                    label="Country"
                                    value={guestData.address?.country}
                                />

                                <DetailItem
                                    icon={MapPin}
                                    label="City"
                                    value={guestData.address?.city}
                                />

                                <DetailItem
                                    icon={MapPin}
                                    label="Street"
                                    value={guestData.address?.street}
                                />
                            </section>

                            <section className="space-y-4">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B08A4A]">
                                    Identity Document
                                </h4>

                                <DetailItem
                                    icon={CreditCard}
                                    label="Document Type"
                                    value={formatTypeId(guestData.idType)}
                                />

                                <DetailItem
                                    icon={CreditCard}
                                    label="Document Number"
                                    value={guestData.idNumber}
                                />
                            </section>

                            <section className="space-y-2">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B08A4A]">
                                    Notes
                                </h4>

                                <p className="rounded-lg border border-[#302C25] bg-[#201E19] p-4 text-sm text-[#E8DFCF]">
                                    {guestData.notes || 'No notes available.'}
                                </p>
                            </section>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => onEdit?.(guestData)}
                                    className="inline-flex items-center gap-2 rounded-lg border border-[#B08540] px-4 py-2 text-sm font-medium text-[#D6B477] transition hover:bg-[#B08540]/10"
                                >
                                    <Pencil size={15} />
                                    Edit Guest
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onDelete?.(guestData)}
                                    className="inline-flex items-center gap-2 rounded-lg border border-red-900/60 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                                >
                                    <Trash2 size={15} />
                                    Delete Guest
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </aside>
        </div>
    )
}

function DetailItem({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <Icon
                size={16}
                className="mt-0.5 shrink-0 text-[#918777]"
            />

            <div className="min-w-0">
                <p className="text-xs text-[#918777]">{label}</p>
                <p className="mt-1 break-words text-sm text-[#F0EADF]">
                    {value || 'Not provided'}
                </p>
            </div>
        </div>
    )
}

export default GuestDetails

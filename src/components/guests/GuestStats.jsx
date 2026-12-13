function StatCard({ value, label, description }) {
    return (
        <div className="flex min-h-[96px] flex-col justify-center rounded-xl border border-[#302C25] bg-[#191815] px-4 py-4">
            <p className="text-2xl font-bold tracking-tight text-[#F5F1E8]">
                {value}
            </p>

            <p className="mt-1 text-sm font-medium text-[#E8DFCF]">{label}</p>

            <p className="mt-0.5 text-xs text-[#82796B]">{description}</p>
        </div>
    )
}

function GuestStats({ totalGuests = 0, guests = [] }) {
    const guestsWithEmail = guests.filter((guest) => guest.email).length

    const guestsWithPhone = guests.filter((guest) => guest.phone).length

    const nationalities = new Set(
        guests.map((guest) => guest.nationality?.trim()).filter(Boolean)
    ).size

    return (
        <section className="grid w-full grid-cols-1 gap-3 px-[2.2%] sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
                value={totalGuests}
                label="Total Guests"
                description="Registered profiles"
            />

            <StatCard
                value={guestsWithEmail}
                label="With Email"
                description="On current page"
            />

            <StatCard
                value={guestsWithPhone}
                label="With Phone"
                description="On current page"
            />

            <StatCard
                value={nationalities}
                label="Nationalities"
                description="Represented on current page"
            />
        </section>
    )
}

export default GuestStats

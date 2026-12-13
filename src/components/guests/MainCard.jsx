import GuestRow from './GuestRow'

function MainCard({ guests = [], isLoading, isError, onViewGuest }) {
    return (
        <div className="w-full overflow-hidden rounded-xl border border-[#302C25] bg-[#191815]">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] border-collapse text-left">
                    <thead>
                        <tr className="border-b border-[#302C25] bg-[#171613]">
                            {[
                                'Guest',
                                'Contact',
                                'Country',
                                'Nationality',
                                'Registered',
                                '',
                            ].map((heading, index) => (
                                <th
                                    key={index}
                                    className="px-4 py-3 text-xs font-medium text-[#918777]"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center text-sm text-[#918777]"
                                >
                                    Loading guests...
                                </td>
                            </tr>
                        ) : isError ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center text-sm text-red-400"
                                >
                                    Failed to load guests.
                                </td>
                            </tr>
                        ) : guests.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center text-sm text-[#918777]"
                                >
                                    No guests found.
                                </td>
                            </tr>
                        ) : (
                            guests.map((guest) => (
                                <GuestRow
                                    key={guest._id}
                                    guest={guest}
                                    onView={onViewGuest}
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default MainCard

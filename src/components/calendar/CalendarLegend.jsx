const statuses = [
    {
        label: 'Confirmed',
        color: 'bg-blue-500',
    },
    {
        label: 'Checked In',
        color: 'bg-emerald-500',
    },
    {
        label: 'Pending',
        color: 'bg-amber-500',
    },
    {
        label: 'Checked Out',
        color: 'bg-slate-500',
    },
    {
        label: 'Cancelled',
        color: 'bg-red-500',
    },
    {
        label: 'No Show',
        color: 'bg-purple-500',
    },
]

function CalendarLegend() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {statuses.map((status) => (
                <div
                    key={status.label}
                    className="flex items-center gap-2"
                >
                    <span
                        className={`h-2.5 w-2.5 rounded-full ${status.color}`}
                    />

                    <span className="text-xs text-muted-foreground">
                        {status.label}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default CalendarLegend

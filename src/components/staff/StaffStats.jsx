const statsConfig = [
    {
        key: 'active',
        label: 'Active',
        color: 'text-emerald-500',
    },
    {
        key: 'onLeave',
        label: 'Suspended',
        color: 'text-amber-500',
    },
    {
        key: 'roles',
        label: 'Roles',
        color: 'text-blue-500',
    },
    {
        key: 'inactive',
        label: 'Pending',
        color: 'text-muted-foreground',
    },
]

function StaffStats({ stats = {} }) {
    return (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map((item) => (
                <div
                    key={item.key}
                    className="rounded-xl border border-border bg-card p-4"
                >
                    <p className={`text-2xl font-semibold ${item.color}`}>
                        {stats[item.key] ?? 0}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {item.label}
                    </p>
                </div>
            ))}
        </section>
    )
}

export default StaffStats

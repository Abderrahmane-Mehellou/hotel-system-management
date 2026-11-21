function StatsCard({ item }) {
    const { Icon, title, value, description } = item
    return (
        <div className="w-[17%] h-[2%] px-5 py-3 border-2 shadow-lg rounded-2xl border-border bg-card text-card-foreground">
            <Icon className="mb-3.5 h-5 w-5 stroke-[1.5]" />
            <div className="mb-2.5 text-sm">{title}</div>
            <div className="mb-2.5 font-serif text-[34px] font-medium leading-none tracking-tight">
                {value}
            </div>
            <div className="text-[12.5px] leading-snug">{description}</div>
        </div>
    )
}

export default StatsCard

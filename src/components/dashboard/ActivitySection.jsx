import Row from './Row'

function ActivitySection({ label, array, icon: Icon, type }) {
    return (
        <div
            className={`w-full ${type === 'arrival' ? 'border-b border-border' : ''} p-4`}
        >
            <div className="flex flex-row items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-card-foreground">
                    <Icon className="h-4 w-4" />
                    <h3 className="text-sm font-medium">{label}</h3>
                </div>
                <span
                    className={`flex items-center justify-center ${type === 'arrival' ? 'bg-purple-200 text-purple-600' : 'bg-orange-200 text-orange-600'} text-xs font-semibold px-2.5 py-1.5 rounded-full`}
                >
                    {array.length}
                </span>
            </div>
            <div className="divide-y divide-border/60">
                {array.map((item) => (
                    <Row
                        key={item.name + item.room}
                        item={item}
                        variant={type}
                    />
                ))}
            </div>
        </div>
    )
}

export default ActivitySection

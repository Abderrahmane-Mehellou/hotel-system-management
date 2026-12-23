import StaffMemberCard from './StaffMemberCard'

function StaffGrid({ members = [], onMemberActions }) {
    if (members.length === 0) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border p-8 text-center">
                <h3 className="font-semibold text-foreground">
                    No team members found
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                    Your hotel team members will appear here.
                </p>
            </div>
        )
    }

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {members.map((member) => (
                <StaffMemberCard
                    key={member._id}
                    member={member}
                    onActions={onMemberActions}
                />
            ))}
        </section>
    )
}

export default StaffGrid

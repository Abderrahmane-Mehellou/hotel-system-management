import { Mail, Phone, MoreHorizontal } from 'lucide-react'

function GuestRow({ guest, onView }) {
    const fullName = [guest.firstName, guest.lastName].filter(Boolean).join(' ')

    const initials = [guest.firstName, guest.lastName]
        .filter(Boolean)
        .map((name) => name.charAt(0).toUpperCase())
        .join('')

    const registeredDate = guest.createdAt
        ? new Date(guest.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
          })
        : 'Unknown'

    const country = guest.address?.country || '—'

    return (
        <tr className="border-b border-border transition-colors hover:bg-muted cursor-pointer">
            <td className="px-4 py-3">
                <button
                    type="button"
                    onClick={() => onView?.(guest)}
                    className="flex min-w-[190px] items-center gap-3 text-left"
                >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-foreground text-xs font-semibold text-muted-foreground">
                        {initials || '?'}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                            {fullName || 'Unnamed Guest'}
                        </p>

                        <p className="mt-0.5 text-xs text-[#82796B]">
                            Since {registeredDate}
                        </p>
                    </div>
                </button>
            </td>

            <td className="px-4 py-3">
                <div className="flex min-w-[190px] flex-col gap-1">
                    <span className="flex items-center gap-2 truncate text-xs text-[#F0EADF]">
                        <Mail
                            size={13}
                            className="shrink-0 text-[#82796B]"
                        />
                        {guest.email || 'No email'}
                    </span>

                    <span className="flex items-center gap-2 text-xs text-[#82796B]">
                        <Phone
                            size={13}
                            className="shrink-0"
                        />
                        {guest.phone || 'No phone'}
                    </span>
                </div>
            </td>

            <td className="px-4 py-3 text-sm text-[#E8DFCF]">{country}</td>

            <td className="px-4 py-3 text-sm text-[#E8DFCF]">
                {guest.nationality || '—'}
            </td>

            <td className="px-4 py-3 text-xs text-[#B8AE9E]">
                {guest.createdAt
                    ? new Date(guest.createdAt).toLocaleDateString()
                    : '—'}
            </td>

            <td className="px-4 py-3 text-right">
                <button
                    type="button"
                    onClick={() => onView?.(guest)}
                    aria-label={`View ${fullName}`}
                    className="rounded-md p-1.5 text-[#82796B] transition hover:bg-[#302C25] hover:text-[#F5F1E8] cursor-pointer"
                >
                    <MoreHorizontal size={18} />
                </button>
            </td>
        </tr>
    )
}

export default GuestRow

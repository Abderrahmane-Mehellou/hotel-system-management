import { useMemo, useState } from 'react'
import { X, Search, CalendarDays, UserRound, BedDouble } from 'lucide-react'

import useGuests from '../../hooks/reservations/useGuests'
import useEditableRooms from '../../hooks/reservations/useEditableRooms'
import useUpdateReservation from '../../hooks/reservations/useUpdateReservation'

function getDateInputValue(value) {
    if (!value) return ''

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return ''

    return date.toISOString().slice(0, 10)
}

function calculateNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0

    const [startYear, startMonth, startDay] = checkIn.split('-').map(Number)
    const [endYear, endMonth, endDay] = checkOut.split('-').map(Number)

    const start = Date.UTC(startYear, startMonth - 1, startDay)
    const end = Date.UTC(endYear, endMonth - 1, endDay)

    return Math.max(0, (end - start) / 86400000)
}

function toNumber(value) {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value)

    if (value && typeof value === 'object') {
        if ('$numberDecimal' in value) {
            return Number(value.$numberDecimal)
        }

        if (typeof value.toString === 'function') {
            const result = Number(value.toString())
            return Number.isFinite(result) ? result : 0
        }
    }

    return 0
}

function formatMoney(amount, currency = 'DZD') {
    if (!Number.isFinite(amount)) return '—'

    try {
        return new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency,
            maximumFractionDigits: 2,
        }).format(amount)
    } catch {
        return `${amount.toLocaleString()} ${currency}`
    }
}

function EditReservation({ item, onClose, onSuccess }) {
    const [guestSearch, setGuestSearch] = useState('')
    const [selectedGuest, setSelectedGuest] = useState({
        _id: item.guestId,
        firstName: item.name,
        lastName: '',
        email: item.email,
        phone: item.phone,
    })

    const [roomId, setRoomId] = useState(item.roomId || '')
    const [checkIn, setCheckIn] = useState(getDateInputValue(item.checkIn))
    const [checkOut, setCheckOut] = useState(getDateInputValue(item.checkOut))
    const [adults, setAdults] = useState(String(item.adults ?? 1))
    const [children, setChildren] = useState(String(item.children ?? 0))
    const [specialRequests, setSpecialRequests] = useState(
        item.specialRequests ?? ''
    )
    const [formError, setFormError] = useState('')

    const { data: guestsResponse, isLoading: guestsLoading } =
        useGuests(guestSearch)

    const { data: roomsResponse, isLoading: roomsLoading } = useEditableRooms()

    const updateReservation = useUpdateReservation()

    const guests = guestsResponse?.data?.guests ?? []
    const rooms = roomsResponse?.data?.rooms ?? []

    // Keep the current room visible even if it is no longer ready.
    const currentRoom = rooms.find(
        (room) => (room._id || room.id) === item.roomId
    )

    const fallbackRoom = {
        _id: item.roomId,
        roomNumber: item.room,
        operationalStatus: 'unknown',
        roomType: {
            name: item.roomType,
            basePrice: item.pricePerNight,
            currency: item.currency,
        },
    }

    const roomForCurrentReservation = currentRoom || fallbackRoom

    const selectableRooms = useMemo(() => {
        const readyRooms = rooms.filter(
            (room) => room.operationalStatus === 'ready'
        )

        const currentIsIncluded = readyRooms.some(
            (room) => (room._id || room.id) === item.roomId
        )

        if (!currentIsIncluded && item.roomId) {
            return [...readyRooms, roomForCurrentReservation]
        }

        return readyRooms
    }, [rooms, item.roomId, roomForCurrentReservation])

    const selectedRoom = selectableRooms.find(
        (room) => (room._id || room.id) === roomId
    )

    const roomType = selectedRoom?.roomType
    const pricePerNight = toNumber(roomType?.basePrice)
    const currency = roomType?.currency || item.currency || 'DZD'

    const nights = calculateNights(checkIn, checkOut)
    const totalPrice = nights * pricePerNight

    const adultsCapacity = Number(roomType?.capacity?.adults ?? 0)
    const childrenCapacity = Number(roomType?.capacity?.children ?? 0)

    const isCurrentRoomReady = selectedRoom?.operationalStatus === 'ready'

    const inputClass =
        'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#B08540] focus:ring-2 focus:ring-[#B08540]/10'

    const labelClass = 'mb-2 block text-sm font-medium text-foreground'

    const handleSubmit = async (event) => {
        event.preventDefault()
        setFormError('')

        if (!selectedGuest?._id && !selectedGuest?.id) {
            setFormError('Please select a guest.')
            return
        }

        if (!selectedRoom) {
            setFormError('Please select a room.')
            return
        }

        if (!isCurrentRoomReady) {
            setFormError(
                'The selected room is not ready. Please select a ready room.'
            )
            return
        }

        if (!checkIn || !checkOut || nights < 1) {
            setFormError('Please select valid check-in and check-out dates.')
            return
        }

        const adultsValue = Number(adults)
        const childrenValue = Number(children)

        if (
            !Number.isInteger(adultsValue) ||
            adultsValue < 1 ||
            !Number.isInteger(childrenValue) ||
            childrenValue < 0
        ) {
            setFormError('Please enter valid guest numbers.')
            return
        }

        if (
            roomType?.capacity &&
            (adultsValue > adultsCapacity || childrenValue > childrenCapacity)
        ) {
            setFormError(
                `This room allows up to ${adultsCapacity} adults and ${childrenCapacity} children.`
            )
            return
        }

        const payload = {
            id: item.id,
            guest: selectedGuest._id || selectedGuest.id,
            room: roomId,
            checkIn,
            checkOut,
            adults: adultsValue,
            children: childrenValue,
            specialRequests: specialRequests.trim(),
        }

        try {
            await updateReservation.mutateAsync(payload)
            onSuccess?.()
        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.error?.message ||
                error.message ||
                'Unable to update reservation.'

            setFormError(message)
        }
    }

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                    <div>
                        <h2 className="text-xl font-semibold text-foreground">
                            Edit Reservation
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Update reservation {item.reference}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        aria-label="Close"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="min-h-0 space-y-6 overflow-y-auto p-6"
                >
                    {/* Guest */}
                    <section>
                        <div className="mb-4 flex items-center gap-2">
                            <UserRound
                                size={18}
                                className="text-[#B08540]"
                            />
                            <h3 className="font-semibold text-foreground">
                                Guest Information
                            </h3>
                        </div>

                        {selectedGuest ? (
                            <div className="flex items-center justify-between rounded-xl border border-[#B08540]/30 bg-[#B08540]/5 p-4">
                                <div>
                                    <p className="font-medium text-foreground">
                                        {selectedGuest.firstName}{' '}
                                        {selectedGuest.lastName}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {selectedGuest.email ||
                                            selectedGuest.phone}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedGuest(null)
                                        setGuestSearch('')
                                        setFormError('')
                                    }}
                                    className="text-sm font-medium text-[#B08540] hover:underline"
                                >
                                    Change
                                </button>
                            </div>
                        ) : (
                            <div>
                                <div className="relative">
                                    <Search
                                        size={17}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />
                                    <input
                                        value={guestSearch}
                                        onChange={(event) =>
                                            setGuestSearch(event.target.value)
                                        }
                                        placeholder="Search guests by name, email or phone..."
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>

                                {guestSearch.trim() && (
                                    <div className="mt-2 max-h-48 overflow-y-auto rounded-xl border border-border bg-background">
                                        {guestsLoading ? (
                                            <p className="p-4 text-sm text-muted-foreground">
                                                Searching guests...
                                            </p>
                                        ) : guests.length > 0 ? (
                                            guests.map((guest) => (
                                                <button
                                                    key={guest._id || guest.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedGuest(guest)
                                                        setGuestSearch('')
                                                        setFormError('')
                                                    }}
                                                    className="flex w-full flex-col border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted"
                                                >
                                                    <span className="text-sm font-medium text-foreground">
                                                        {guest.firstName}{' '}
                                                        {guest.lastName}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {guest.email ||
                                                            guest.phone}
                                                    </span>
                                                </button>
                                            ))
                                        ) : (
                                            <p className="p-4 text-sm text-muted-foreground">
                                                No guests found.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </section>

                    {/* Room */}
                    <section>
                        <div className="mb-4 flex items-center gap-2">
                            <BedDouble
                                size={18}
                                className="text-[#B08540]"
                            />
                            <h3 className="font-semibold text-foreground">
                                Room Selection
                            </h3>
                        </div>

                        <label className={labelClass}>Room</label>
                        <select
                            value={roomId}
                            onChange={(event) => {
                                setRoomId(event.target.value)
                                setFormError('')
                            }}
                            className={inputClass}
                            required
                            disabled={roomsLoading}
                        >
                            <option value="">
                                {roomsLoading
                                    ? 'Loading rooms...'
                                    : 'Select a room'}
                            </option>

                            {selectableRooms.map((room) => {
                                const id = room._id || room.id
                                const isReady =
                                    room.operationalStatus === 'ready'

                                return (
                                    <option
                                        key={id}
                                        value={id}
                                    >
                                        Room {room.roomNumber} —{' '}
                                        {room.roomType?.name || 'Room'}
                                        {!isReady
                                            ? ' (Current room - not ready)'
                                            : ''}
                                    </option>
                                )
                            })}
                        </select>

                        {selectedRoom && (
                            <div className="mt-3 rounded-xl border border-border bg-muted/40 p-4">
                                <div className="flex flex-wrap justify-between gap-3">
                                    <div>
                                        <p className="font-medium text-foreground">
                                            Room {selectedRoom.roomNumber}
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {roomType?.name || 'Room'}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-semibold text-foreground">
                                            {formatMoney(
                                                pricePerNight,
                                                currency
                                            )}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Per night
                                        </p>
                                    </div>
                                </div>

                                {!isCurrentRoomReady && (
                                    <p className="mt-3 text-xs text-amber-600">
                                        This room is not ready. Select a ready
                                        room before saving.
                                    </p>
                                )}

                                {roomType?.capacity && (
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        Capacity: {adultsCapacity} adults and{' '}
                                        {childrenCapacity} children
                                    </p>
                                )}
                            </div>
                        )}

                        {!roomsLoading && selectableRooms.length === 0 && (
                            <p className="mt-2 text-sm text-amber-600">
                                No rooms are available for selection.
                            </p>
                        )}
                    </section>

                    {/* Dates */}
                    <section>
                        <div className="mb-4 flex items-center gap-2">
                            <CalendarDays
                                size={18}
                                className="text-[#B08540]"
                            />
                            <h3 className="font-semibold text-foreground">
                                Stay Details
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>Check-in</label>
                                <input
                                    type="date"
                                    value={checkIn}
                                    onChange={(event) => {
                                        setCheckIn(event.target.value)

                                        if (
                                            checkOut &&
                                            event.target.value >= checkOut
                                        ) {
                                            setCheckOut('')
                                        }
                                    }}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Check-out</label>
                                <input
                                    type="date"
                                    value={checkOut}
                                    min={checkIn || undefined}
                                    onChange={(event) =>
                                        setCheckOut(event.target.value)
                                    }
                                    className={inputClass}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Adults</label>
                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={adults}
                                    onChange={(event) =>
                                        setAdults(event.target.value)
                                    }
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Children</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={children}
                                    onChange={(event) =>
                                        setChildren(event.target.value)
                                    }
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Special requests */}
                    <section>
                        <label className={labelClass}>
                            Special Requests
                            <span className="ml-2 font-normal text-muted-foreground">
                                (Optional)
                            </span>
                        </label>
                        <textarea
                            value={specialRequests}
                            onChange={(event) =>
                                setSpecialRequests(event.target.value)
                            }
                            maxLength={1000}
                            rows={3}
                            placeholder="Any additional requests..."
                            className={`${inputClass} resize-y`}
                        />
                    </section>

                    {/* Price summary */}
                    <section className="rounded-xl border border-[#B08540]/25 bg-[#B08540]/5 p-4">
                        <div className="flex justify-between text-sm text-muted-foreground">
                            <span>Price per night</span>
                            <span>{formatMoney(pricePerNight, currency)}</span>
                        </div>

                        <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                            <span>Number of nights</span>
                            <span>{nights}</span>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#B08540]/20 pt-3">
                            <span className="font-semibold text-foreground">
                                Estimated total
                            </span>
                            <span className="text-xl font-bold text-[#B08540]">
                                {formatMoney(totalPrice, currency)}
                            </span>
                        </div>

                        <p className="mt-2 text-xs text-muted-foreground">
                            Final price is calculated and confirmed by the
                            server.
                        </p>
                    </section>

                    {formError && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-600"
                        >
                            {formError}
                        </div>
                    )}

                    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                updateReservation.isPending || roomsLoading
                            }
                            className="rounded-xl bg-[#B08540] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#98713A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {updateReservation.isPending
                                ? 'Saving...'
                                : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditReservation

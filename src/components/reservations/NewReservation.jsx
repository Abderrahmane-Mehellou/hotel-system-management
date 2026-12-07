import { useMemo, useState } from 'react'
import { X, Search, CalendarDays, UserRound, BedDouble } from 'lucide-react'

import useGuests from '../../hooks/reservations/useGuests'
import useRooms from '../../hooks/reservations/useRooms'
import useCreateReservation from '../../hooks/reservations/useCreateReservation'

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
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

function NewReservation({ onClose }) {
    const [guestSearch, setGuestSearch] = useState('')
    const [selectedGuest, setSelectedGuest] = useState(null)
    const [roomId, setRoomId] = useState('')
    const [checkIn, setCheckIn] = useState('')
    const [checkOut, setCheckOut] = useState('')
    const [adults, setAdults] = useState(1)
    const [children, setChildren] = useState(0)
    const [specialRequests, setSpecialRequests] = useState('')
    const [formError, setFormError] = useState('')

    const { data: guestsResponse, isLoading: guestsLoading } =
        useGuests(guestSearch)

    const { data: roomsResponse, isLoading: roomsLoading } = useRooms()

    console.log(roomsResponse)

    const createReservation = useCreateReservation()

    const guests = guestsResponse?.data?.guests ?? []
    const rooms = roomsResponse?.data?.rooms ?? []

    const selectedRoom = useMemo(
        () => rooms.find((room) => (room._id || room.id) === roomId),
        [rooms, roomId]
    )

    const roomType = selectedRoom?.roomType
    const pricePerNight = toNumber(roomType?.basePrice)
    const currency = roomType?.currency || 'DZD'
    const nights = calculateNights(checkIn, checkOut)
    const totalPrice = nights * pricePerNight

    const capacity = roomType?.capacity
        ? Number(roomType.capacity.adults || 0) +
          Number(roomType.capacity.children || 0)
        : null

    const totalGuests = Number(adults) + Number(children)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setFormError('')

        if (!selectedGuest) {
            setFormError('Please select a guest.')
            return
        }

        if (!selectedRoom) {
            setFormError('Please select a room.')
            return
        }

        if (!checkIn || !checkOut || nights < 1) {
            setFormError('Please select valid check-in and check-out dates.')
            return
        }

        if (capacity !== null && totalGuests > capacity) {
            setFormError(
                `This room can accommodate a maximum of ${capacity} guests.`
            )
            return
        }

        const payload = {
            guest: selectedGuest._id || selectedGuest.id,
            room: roomId,
            checkIn,
            checkOut,
            adults: Number(adults),
            children: Number(children),
            specialRequests: specialRequests.trim(),
        }

        try {
            await createReservation.mutateAsync(payload)
            onClose()
        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.error?.message ||
                error.message ||
                'Unable to create reservation.'

            setFormError(message)
        }
    }

    const inputClass =
        'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#B08540] focus:ring-2 focus:ring-[#B08540]/10'

    const labelClass = 'mb-2 block text-sm font-medium text-foreground'

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                    <div>
                        <h2 className="text-xl font-semibold text-foreground">
                            New Reservation
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Create a reservation for your hotel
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
                                                No guests found. Add this guest
                                                from the Guests page first.
                                            </p>
                                        )}
                                    </div>
                                )}

                                {!guestSearch.trim() && (
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        Search for an existing guest to
                                        continue.
                                    </p>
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

                        <label className={labelClass}>Available rooms</label>
                        <select
                            value={roomId}
                            onChange={(event) => setRoomId(event.target.value)}
                            className={inputClass}
                            required
                        >
                            <option value="">
                                {roomsLoading
                                    ? 'Loading rooms...'
                                    : 'Select a room'}
                            </option>

                            {rooms.map((room) => (
                                <option
                                    key={room._id || room.id}
                                    value={room._id || room.id}
                                >
                                    Room {room.roomNumber} —{' '}
                                    {room.roomType?.name || 'Room'} —{' '}
                                    {formatMoney(
                                        toNumber(room.roomType?.basePrice),
                                        room.roomType?.currency || 'DZD'
                                    )}{' '}
                                    / night
                                </option>
                            ))}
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

                                {capacity !== null && (
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        Maximum capacity: {capacity} guests
                                    </p>
                                )}
                            </div>
                        )}

                        {!roomsLoading && rooms.length === 0 && (
                            <p className="mt-2 text-sm text-amber-600">
                                No ready rooms found for this hotel.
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
                                    min={getLocalDateString()}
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
                                    min={checkIn || getLocalDateString()}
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
                            disabled={createReservation.isPending}
                            className="rounded-xl bg-[#B08540] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#98713A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {createReservation.isPending
                                ? 'Creating...'
                                : 'Create Reservation'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default NewReservation

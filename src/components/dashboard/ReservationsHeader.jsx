function ReservationsHeader() {
    return (
        <div className="flex flex-row items-center justify-between px-[2%] py-[1%] text-muted-foreground border-b border-border">
            <p className="flex-2">Guest</p>
            <p className="flex-1">Room</p>
            <p className="flex-1">Check-in</p>
            <p className="flex-1">Check-out</p>
            <p className="flex-1">Status</p>
            <p className="flex-1 text-end">Amount</p>
        </div>
    )
}

export default ReservationsHeader

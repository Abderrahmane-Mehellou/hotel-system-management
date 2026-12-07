import { ChevronDown } from 'lucide-react'

function TableHeader() {
    return (
        <div className="flex flex-row items-center gap-5 w-full text-md text-muted-foreground p-5 border-b-2 border-border">
            <p className="flex flex-row flex-3 gap-2 cursor-pointer hover:text-foreground">
                ID <ChevronDown />{' '}
            </p>
            <p className="flex flex-row gap-2 flex-3 cursor-pointer hover:text-foreground">
                Guest <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-2 cursor-pointer hover:text-foreground">
                Room <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-2 cursor-pointer hover:text-foreground">
                Check-in <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-2 cursor-pointer hover:text-foreground">
                Check-out <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-1 cursor-pointer hover:text-foreground">
                Guests <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-2 cursor-pointer hover:text-foreground">
                Status <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-2 cursor-pointer hover:text-foreground">
                Payment <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-1 cursor-pointer hover:text-foreground">
                Amount <ChevronDown />
            </p>
            <p className="flex flex-row gap-2 flex-1 cursor-pointer hover:text-foreground"></p>
        </div>
    )
}

export default TableHeader

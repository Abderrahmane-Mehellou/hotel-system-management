import { ChevronLeft, ChevronRight } from 'lucide-react'

function getPageNumbers(currentPage, totalPages) {
    const pages = []
    const delta = 1 // neighbors to show on each side of current page

    for (let i = 1; i <= totalPages; i++) {
        const isEdge = i === 1 || i === totalPages
        const isNearCurrent = Math.abs(i - currentPage) <= delta
        if (isEdge || isNearCurrent) {
            pages.push(i)
        } else if (pages[pages.length - 1] !== '...') {
            pages.push('...')
        }
    }
    return pages
}

function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }) {
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))
    const start = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
    const end = Math.min(currentPage * itemsPerPage, totalItems)

    const canGoPrev = currentPage > 1
    const canGoNext = currentPage < totalPages
    const pageNumbers = getPageNumbers(currentPage, totalPages)

    return (
        <div className="flex flex-row items-center justify-between gap-4 border-t border-border px-5 py-4">
            <p className="text-sm text-muted-foreground">
                Showing{' '}
                <span className="font-medium text-card-foreground">
                    {start}
                </span>{' '}
                –{' '}
                <span className="font-medium text-card-foreground">{end}</span>{' '}
                of{' '}
                <span className="font-medium text-card-foreground">
                    {totalItems}
                </span>
            </p>

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    onClick={() => canGoPrev && onPageChange(currentPage - 1)}
                    disabled={!canGoPrev}
                    aria-label="Previous page"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 border-4 border-border"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>

                {pageNumbers.map((page, i) =>
                    page === '...' ? (
                        <span
                            key={`ellipsis-${i}`}
                            className="flex h-8 w-8 items-center justify-center text-sm text-muted-foreground"
                        >
                            …
                        </span>
                    ) : (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            aria-label={`Page ${page}`}
                            aria-current={
                                page === currentPage ? 'page' : undefined
                            }
                            className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium ${
                                page === currentPage
                                    ? 'bg-foreground text-background'
                                    : 'bg-background text-foreground'
                            }`}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    type="button"
                    onClick={() => canGoNext && onPageChange(currentPage + 1)}
                    disabled={!canGoNext}
                    aria-label="Next page"
                    className="flex h-8 w-8 items-center justify-center rounded-md text--foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 border-4 border-border"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

export default Pagination

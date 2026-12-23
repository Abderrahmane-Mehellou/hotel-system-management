import {
    X,
    BedDouble,
    Users,
    MapPin,
    CreditCard,
    ImageOff,
    CalendarDays,
    Pencil,
    Upload,
    Trash2,
} from 'lucide-react'

import { useRef, useState } from 'react'

import { useQueryClient } from '@tanstack/react-query'
import {
    uploadRoomImages,
    deleteRoomImage,
    replaceRoomImages,
} from '../../services/roomService'

function parseDecimal(value) {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value)
    if (value?.$numberDecimal) return Number(value.$numberDecimal)
    return 0
}

function formatPrice(value, currency = 'DZD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(parseDecimal(value))
}

const STATUS_LABELS = {
    ready: 'Ready',
    maintenance: 'Maintenance',
    out_of_service: 'Out of Service',
}

const HOUSEKEEPING_LABELS = {
    clean: 'Clean',
    dirty: 'Dirty',
    cleaning: 'Cleaning',
    inspected: 'Inspected',
}

function RoomDetails({ room, onClose, onEdit }) {
    const ref = useRef(null)
    const fileInputRef = useRef(null)
    const queryClient = useQueryClient()

    const [selectedImages, setSelectedImages] = useState([])
    const [isUploading, setIsUploading] = useState(false)
    const [uploadError, setUploadError] = useState('')
    const [deletingImageId, setDeletingImageId] = useState(null)
    const [imageToDelete, setImageToDelete] = useState(null)
    const [isReplacing, setIsReplacing] = useState(false)
    const [showReplaceConfirmation, setShowReplaceConfirmation] =
        useState(false)

    if (!room) return null

    const images = room.images ?? []

    const adults = room.roomType?.capacity?.adults ?? 0
    const children = room.roomType?.capacity?.children ?? 0

    const status = room.operationalStatus

    const statusClass = {
        ready: 'bg-emerald-500/15 text-emerald-500',
        maintenance: 'bg-red-500/15 text-red-500',
        out_of_service: 'bg-gray-500/15 text-gray-400',
    }

    const handleUploadImages = async () => {
        if (isReplacing || deletingImageId) return
        if (!selectedImages.length) return

        try {
            setIsUploading(true)
            setUploadError('')

            await uploadRoomImages(room._id, selectedImages)

            await queryClient.invalidateQueries({
                queryKey: ['rooms'],
            })

            await queryClient.invalidateQueries({
                queryKey: ['room', room._id],
            })

            setSelectedImages([])

            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        } catch (error) {
            setUploadError(
                error.response?.data?.message || 'Failed to upload images.'
            )
        } finally {
            setIsUploading(false)
        }
    }

    const handleReplaceImages = async () => {
        if (isUploading || deletingImageId) return

        if (!selectedImages.length) return

        try {
            setIsReplacing(true)
            setUploadError('')

            await replaceRoomImages(room._id, selectedImages)

            setShowReplaceConfirmation(false)
            setSelectedImages([])

            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }

            await queryClient.invalidateQueries({
                queryKey: ['rooms'],
            })

            await queryClient.invalidateQueries({
                queryKey: ['room', room._id],
            })
        } catch (error) {
            setUploadError(
                error.response?.data?.message || 'Failed to replace images.'
            )
        } finally {
            setIsReplacing(false)
        }
    }

    const handleDeleteImage = async (imageId) => {
        if (isUploading || isReplacing || deletingImageId) return
        try {
            setDeletingImageId(imageId)
            setUploadError('')

            await deleteRoomImage(room._id, imageId)

            await queryClient.invalidateQueries({
                queryKey: ['rooms'],
            })

            setImageToDelete(null)

            await queryClient.invalidateQueries({
                queryKey: ['room', room._id],
            })
        } catch (error) {
            setUploadError(
                error.response?.data?.message || 'Failed to delete image.'
            )
        } finally {
            setDeletingImageId(null)
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end bg-black/50"
            ref={ref}
            onClick={(e) => e.target === ref.current && onClose?.()}
        >
            <div className="h-full w-full max-w-xl overflow-y-auto border-l border-border bg-background shadow-2xl">
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-foreground">
                            Room {room.roomNumber}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Room information and details
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => onEdit?.(room)}
                            className="flex items-center gap-2 rounded-lg bg-[#B08540] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#967038]"
                        >
                            <Pencil size={15} />
                            Edit Room
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close room details"
                            className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <div className="space-y-6 p-6">
                    {/* Images */}
                    <section>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            className="hidden"
                            onChange={(e) =>
                                setSelectedImages(
                                    Array.from(e.target.files || [])
                                )
                            }
                        />
                        {images.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
                                {images.map((image, index) => (
                                    <div
                                        key={
                                            image._id ?? image.publicId ?? index
                                        }
                                        className="group relative overflow-hidden rounded-xl"
                                    >
                                        <img
                                            src={image.url}
                                            alt={`Room ${room.roomNumber} - ${index + 1}`}
                                            className="h-40 w-full object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setImageToDelete(image)
                                            }
                                            disabled={
                                                deletingImageId === image._id
                                            }
                                            aria-label="Delete image"
                                            className="absolute right-2 top-2 rounded-lg bg-red-500 p-2 text-white opacity-100 transition hover:bg-red-600 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card text-muted-foreground">
                                <ImageOff
                                    size={36}
                                    strokeWidth={1.3}
                                />
                                <span className="text-sm">
                                    No room images available
                                </span>
                                <div className="mb-3 flex flex-wrap items-center gap-2"></div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading || isReplacing}
                            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-secondary disabled:opacity-50 mt-3"
                        >
                            <Upload size={16} />
                            Select Images
                        </button>

                        {selectedImages.length > 0 && (
                            <span className="text-xs text-muted-foreground">
                                {selectedImages.length} image(s) selected
                            </span>
                        )}

                        {selectedImages.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={handleUploadImages}
                                    disabled={isUploading || isReplacing}
                                    className="rounded-lg bg-[#B08540] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#967038] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isUploading
                                        ? 'Uploading...'
                                        : 'Add Images'}
                                </button>

                                {images.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowReplaceConfirmation(true)
                                        }
                                        disabled={isUploading || isReplacing}
                                        className="rounded-lg border border-red-500/40 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Replace All Images
                                    </button>
                                )}
                            </div>
                        )}

                        {uploadError && (
                            <p className="mt-2 text-sm text-red-500">
                                {uploadError}
                            </p>
                        )}
                    </section>

                    {/* Status */}
                    <section className="flex flex-wrap gap-2">
                        <span
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${statusClass[status] ?? statusClass.out_of_service}`}
                        >
                            {STATUS_LABELS[status] ?? 'Unknown'}
                        </span>

                        <span className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground">
                            {HOUSEKEEPING_LABELS[room.housekeepingStatus] ??
                                'Unknown'}
                        </span>
                    </section>

                    {/* Room information */}
                    <section>
                        <h3 className="mb-4 text-sm font-semibold text-foreground">
                            General Information
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-xl border border-border bg-card p-4">
                                <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                                    <BedDouble size={16} />
                                    <span className="text-xs">Room Type</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground">
                                    {room.roomType?.name ?? 'Unknown'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-border bg-card p-4">
                                <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                                    <MapPin size={16} />
                                    <span className="text-xs">Floor</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground">
                                    {room.floor ?? 'Unassigned'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-border bg-card p-4">
                                <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                                    <Users size={16} />
                                    <span className="text-xs">Adults</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground">
                                    {adults}
                                </p>
                            </div>

                            <div className="rounded-xl border border-border bg-card p-4">
                                <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                                    <Users size={16} />
                                    <span className="text-xs">Children</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground">
                                    {children}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Price */}
                    <section className="rounded-xl border border-border bg-card p-4">
                        <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                            <CreditCard size={17} />
                            <span className="text-xs">Base Price / Night</span>
                        </div>

                        <p className="text-2xl font-bold text-primary">
                            {formatPrice(
                                room.roomType?.basePrice,
                                room.roomType?.currency
                            )}
                        </p>
                    </section>

                    {/* Notes */}
                    <section>
                        <h3 className="mb-3 text-sm font-semibold text-foreground">
                            Notes
                        </h3>

                        <div className="rounded-xl border border-border bg-card p-4">
                            <p className="text-sm leading-6 text-muted-foreground">
                                {room.notes?.trim() || 'No additional notes.'}
                            </p>
                        </div>
                    </section>

                    {/* Dates */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                            <CalendarDays size={16} />
                            Record Information
                        </h3>

                        <div className="space-y-2 text-xs text-muted-foreground">
                            <p>
                                Created:{' '}
                                {room.createdAt
                                    ? new Date(room.createdAt).toLocaleString()
                                    : '—'}
                            </p>
                            <p>
                                Last Updated:{' '}
                                {room.updatedAt
                                    ? new Date(room.updatedAt).toLocaleString()
                                    : '—'}
                            </p>
                        </div>
                    </section>
                </div>
            </div>

            {imageToDelete && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-image-title"
                        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/10">
                                <Trash2
                                    size={22}
                                    className="text-red-500"
                                />
                            </div>

                            <div>
                                <h3
                                    id="delete-image-title"
                                    className="text-lg font-semibold text-card-foreground"
                                >
                                    Delete Room Image?
                                </h3>

                                <p className="text-xs text-muted-foreground">
                                    Room {room.roomNumber}
                                </p>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Are you sure you want to delete this image? This
                            action cannot be undone.
                        </p>

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={deletingImageId !== null}
                                onClick={() => setImageToDelete(null)}
                                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-card-foreground transition hover:bg-muted disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deletingImageId !== null}
                                onClick={() =>
                                    handleDeleteImage(imageToDelete._id)
                                }
                                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Trash2 size={15} />
                                {deletingImageId !== null
                                    ? 'Deleting...'
                                    : 'Delete Image'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showReplaceConfirmation && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="replace-image-title"
                        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/10">
                                <Upload
                                    size={22}
                                    className="text-[#B08540]"
                                />
                            </div>

                            <div>
                                <h3
                                    id="replace-image-title"
                                    className="text-lg font-semibold text-card-foreground"
                                >
                                    Replace All Room Images?
                                </h3>

                                <p className="text-xs text-muted-foreground">
                                    Room {room.roomNumber}
                                </p>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            This will permanently replace all existing room
                            images with the selected images. This action cannot
                            be undone.
                        </p>

                        <p className="mt-3 text-xs font-medium text-foreground">
                            Selected images: {selectedImages.length}
                        </p>

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={isReplacing}
                                onClick={() =>
                                    setShowReplaceConfirmation(false)
                                }
                                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-card-foreground transition hover:bg-muted disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={isReplacing || !selectedImages.length}
                                onClick={handleReplaceImages}
                                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Upload size={15} />
                                {isReplacing
                                    ? 'Replacing...'
                                    : 'Yes, Replace All'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RoomDetails

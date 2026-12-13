import { useState } from 'react'

import Header from '../components/guests/Header'
import ControlCenter from '../components/guests/ControlCenter'
import GuestStats from '../components/guests/GuestStats'
import MainCard from '../components/guests/MainCard'
import AddGuestModal from '../components/guests/AddGuestModal'
import GuestDetails from '../components/guests/GuestDetails'
import EditGuestModal from '../components/guests/EditGuestModal'
import Pagination from '../components/common/Pagination'
import DeleteGuestModal from '../components/guests/DeleteGuestModal'

import useDeleteGuest from '../hooks/guests/useDeleteGuest'
import useGuests from '../hooks/guests/useGuests'
import useGuest from '../hooks/guests/useGuest'
import useCreateGuest from '../hooks/guests/useCreateGuest'
import useUpdateGuest from '../hooks/guests/useUpdateGuest'

function Guests() {
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [selectedGuestId, setSelectedGuestId] = useState(null)
    const [editingGuest, setEditingGuest] = useState(null)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [deletingGuest, setDeletingGuest] = useState(null)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

    const { data, isLoading, isError } = useGuests({
        page,
        limit: 8,
        search,
    })

    const {
        data: guestDetailsData,
        isLoading: isGuestLoading,
        isError: isGuestError,
    } = useGuest(selectedGuestId)

    const createGuestMutation = useCreateGuest()
    const updateGuestMutation = useUpdateGuest()
    const deleteGuestMutation = useDeleteGuest()

    const guests = data?.data?.guests ?? []
    const totalGuests = data?.pagination?.total ?? 0

    function handleSearchChange(value) {
        setSearch(value)
        setPage(1)
    }

    function handleAddGuest(guestData) {
        createGuestMutation.mutate(guestData, {
            onSuccess: () => {
                setIsAddModalOpen(false)
                setPage(1)
            },
        })
    }

    function handleEditGuest(guest) {
        setEditingGuest(guest)
        setIsEditModalOpen(true)
    }

    function handleUpdateGuest(guestData) {
        updateGuestMutation.mutate(
            {
                guestId: editingGuest._id,
                guestData,
            },
            {
                onSuccess: () => {
                    setIsEditModalOpen(false)
                    setEditingGuest(null)
                },
            }
        )
    }

    function handleDeleteGuest(guest) {
        setDeletingGuest(guest)
        deleteGuestMutation.reset()
        setIsDeleteModalOpen(true)
    }

    function handleConfirmDelete() {
        if (!deletingGuest?._id) return

        deleteGuestMutation.mutate(deletingGuest._id, {
            onSuccess: () => {
                setIsDeleteModalOpen(false)
                setDeletingGuest(null)
                setSelectedGuestId(null)
            },
        })
    }

    return (
        <div className="flex h-full w-full flex-col gap-5 pb-8">
            <Header
                totalGuests={totalGuests}
                onAddGuest={() => setIsAddModalOpen(true)}
            />

            <ControlCenter
                search={search}
                onSearchChange={handleSearchChange}
            />

            <GuestStats
                totalGuests={totalGuests}
                guests={guests}
            />

            <div className="flex w-full flex-col gap-4 px-[2.2%]">
                <MainCard
                    guests={guests}
                    isLoading={isLoading}
                    isError={isError}
                    onViewGuest={(guest) => setSelectedGuestId(guest._id)}
                />

                {!isLoading && !isError && totalGuests > 0 && (
                    <Pagination
                        currentPage={page}
                        itemsPerPage={8}
                        totalItems={totalGuests}
                        onPageChange={setPage}
                    />
                )}
            </div>

            <AddGuestModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleAddGuest}
                isSubmitting={createGuestMutation.isPending}
            />

            {selectedGuestId && (
                <GuestDetails
                    guest={guestDetailsData}
                    isLoading={isGuestLoading}
                    isError={isGuestError}
                    onClose={() => setSelectedGuestId(null)}
                    onEdit={handleEditGuest}
                    onDelete={handleDeleteGuest}
                />
            )}

            <EditGuestModal
                isOpen={isEditModalOpen}
                guest={editingGuest}
                onClose={() => {
                    setIsEditModalOpen(false)
                    setEditingGuest(null)
                }}
                onSubmit={handleUpdateGuest}
                isSubmitting={updateGuestMutation.isPending}
            />

            <DeleteGuestModal
                isOpen={isDeleteModalOpen}
                guest={deletingGuest}
                onClose={() => {
                    if (deleteGuestMutation.isPending) return

                    setIsDeleteModalOpen(false)
                    setDeletingGuest(null)
                    deleteGuestMutation.reset()
                }}
                onConfirm={handleConfirmDelete}
                isDeleting={deleteGuestMutation.isPending}
                error={deleteGuestMutation.error}
            />
        </div>
    )
}

export default Guests

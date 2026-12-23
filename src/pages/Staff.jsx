import { useMemo, useState } from 'react'

import StaffHeader from '../components/staff/StaffHeader'
import StaffStats from '../components/staff/StaffStats'
import StaffGrid from '../components/staff/StaffGrid'
import StaffToolbar from '../components/staff/StaffToolbar'
import ChangeStaffRoleModal from '../components/staff/ChangeStaffRoleModal'
import ChangeStaffStatusModal from '../components/staff/ChangeStaffStatusModal'
import RemoveStaffModal from '../components/staff/RemoveStaffModal'
import StaffDetails from '../components/staff/StaffDetails'
import AddStaffModal from '../components/staff/AddStaffModal'

import useAddStaff from '../hooks/staff/useAddStaff'
import useRemoveStaff from '../hooks/staff/useRemoveStaff'
import useStaff from '../hooks/staff/useStaff'
import useUpdateStaff from '../hooks/staff/useUpdateStaff'

function Staff() {
    const [isInviteOpen, setIsInviteOpen] = useState(false)
    const [selectedMember, setSelectedMember] = useState(null)
    const [isRoleModalOpen, setIsRoleModalOpen] = useState(false)
    const [actionError, setActionError] = useState('')
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
    const [search, setSearch] = useState('')
    const [role, setRole] = useState('all')
    const [status, setStatus] = useState('all')
    const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false)
    const [isDetailsOpen, setIsDetailsOpen] = useState(false)

    const { data, isLoading, isError, error } = useStaff({
        page: 1,
        limit: 100,
        role,
        status,
    })

    const { data: allStaffData } = useStaff({
        page: 1,
        limit: 100,
        role: 'all',
        status: 'all',
    })

    const allMembers = allStaffData?.data?.members ?? []

    const updateStaffMutation = useUpdateStaff()

    const removeStaffMutation = useRemoveStaff()

    const addStaffMutation = useAddStaff()

    const members = data?.data?.members ?? []

    const filteredMembers = useMemo(() => {
        const normalizedSearch = search
            .trim()
            .toLowerCase()
            .replace(/\s+/g, ' ')

        if (!normalizedSearch) return members

        return members.filter((member) => {
            const user = member.user ?? {}

            const fullName = [user.firstName ?? '', user.lastName ?? '']
                .join(' ')
                .toLowerCase()

            const email = (user.email ?? '').toLowerCase()
            const phone = (user.phone ?? '').toLowerCase()
            const roleName = (member.role ?? '').toLowerCase()
            const phoneTemplate = '+213'

            return (
                fullName.includes(normalizedSearch) ||
                email.includes(normalizedSearch) ||
                phone.includes(phoneTemplate + normalizedSearch.slice(1)) ||
                roleName.includes(normalizedSearch)
            )
        })
    }, [members, search])

    const stats = {
        active: allMembers.filter((member) => member.status === 'active')
            .length,

        onLeave: allMembers.filter((member) => member.status === 'suspended')
            .length,

        roles: new Set(allMembers.map((member) => member.role)).size,

        inactive: allMembers.filter((member) => member.status === 'invited')
            .length,
    }

    function handleMemberAction(action, member) {
        setActionError('')

        if (action === 'edit') {
            setSelectedMember(member)
            setIsRoleModalOpen(true)
            return
        }

        if (action === 'toggle-status') {
            setSelectedMember(member)
            setIsStatusModalOpen(true)
            return
        }

        if (action === 'remove') {
            setSelectedMember(member)
            setIsRemoveModalOpen(true)
            return
        }

        if (action === 'view') {
            setSelectedMember(member)
            setIsDetailsOpen(true)
            return
        }

        console.log('Staff action:', action, member)
    }

    async function handleChangeRole(newRole) {
        if (!selectedMember) return

        setActionError('')

        try {
            await updateStaffMutation.mutateAsync({
                memberId: selectedMember._id,
                memberData: { role: newRole },
            })

            setIsRoleModalOpen(false)
            setSelectedMember(null)
        } catch (err) {
            setActionError(
                err?.response?.data?.message || 'Failed to update staff role.'
            )
        }
    }

    async function handleChangeStatus(nextStatus) {
        if (!selectedMember) return

        setActionError('')

        try {
            await updateStaffMutation.mutateAsync({
                memberId: selectedMember._id,
                memberData: { status: nextStatus },
            })

            setIsStatusModalOpen(false)
            setSelectedMember(null)
        } catch (err) {
            setActionError(
                err?.response?.data?.message || 'Failed to update staff status.'
            )
        }
    }

    async function handleRemoveStaff() {
        if (!selectedMember) return

        setActionError('')

        try {
            await removeStaffMutation.mutateAsync(selectedMember._id)

            setIsRemoveModalOpen(false)
            setSelectedMember(null)
        } catch (err) {
            setActionError(
                err?.response?.data?.message || 'Failed to remove staff member.'
            )
        }
    }

    async function handleAddStaff(memberData) {
        setActionError('')

        try {
            await addStaffMutation.mutateAsync(memberData)

            setIsInviteOpen(false)
        } catch (err) {
            setActionError(
                err?.response?.data?.message || 'Failed to add staff member.'
            )
        }
    }

    if (isLoading) {
        return (
            <div className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
                Loading staff...
            </div>
        )
    }

    if (isError) {
        return (
            <div className="flex min-h-64 items-center justify-center text-sm text-red-500">
                {error?.response?.data?.message ||
                    'Failed to load staff members.'}
            </div>
        )
    }

    return (
        <div className="flex w-full flex-col gap-6 p-4 sm:p-6">
            <StaffHeader
                totalMembers={data?.total ?? members.length}
                onInvite={() => setIsInviteOpen(true)}
            />

            <StaffStats stats={stats} />

            <StaffToolbar
                search={search}
                onSearchChange={setSearch}
                role={role}
                onRoleChange={setRole}
                status={status}
                onStatusChange={setStatus}
            />

            {actionError && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                    {actionError}
                </p>
            )}

            <StaffGrid
                members={filteredMembers}
                onMemberActions={handleMemberAction}
            />

            <ChangeStaffRoleModal
                member={selectedMember}
                isOpen={isRoleModalOpen}
                onClose={() => {
                    if (updateStaffMutation.isPending) return

                    setIsRoleModalOpen(false)
                    setSelectedMember(null)
                }}
                onSubmit={handleChangeRole}
                isPending={updateStaffMutation.isPending}
            />

            <ChangeStaffStatusModal
                member={selectedMember}
                isOpen={isStatusModalOpen}
                onClose={() => {
                    if (updateStaffMutation.isPending) return
                    setIsStatusModalOpen(false)
                    setSelectedMember(null)
                }}
                onConfirm={handleChangeStatus}
                isPending={updateStaffMutation.isPending}
            />

            <RemoveStaffModal
                member={selectedMember}
                isOpen={isRemoveModalOpen}
                onClose={() => {
                    if (removeStaffMutation.isPending) return
                    setIsRemoveModalOpen(false)
                    setSelectedMember(null)
                }}
                onConfirm={handleRemoveStaff}
                isPending={removeStaffMutation.isPending}
            />

            <StaffDetails
                member={selectedMember}
                isOpen={isDetailsOpen}
                onClose={() => {
                    setIsDetailsOpen(false)
                    setSelectedMember(null)
                }}
            />

            <AddStaffModal
                isOpen={isInviteOpen}
                onClose={() => {
                    if (addStaffMutation.isPending) return
                    setIsInviteOpen(false)
                }}
                onSubmit={handleAddStaff}
                isPending={addStaffMutation.isPending}
            />
        </div>
    )
}

export default Staff

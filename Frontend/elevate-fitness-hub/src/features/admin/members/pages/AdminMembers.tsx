import { toast } from "@/components/ui/sonner";
import MemberDeleteDialog from "../components/MemberDeleteDialog";
import MemberFormModal from "../components/MemberFormModal";
import MembersStats from "../components/MembersStats";
import MembersTable from "../components/MembersTable";
import MembersToolbar from "../components/MembersToolbar";
import { useMembers } from "../hooks/useMembers";

export default function AdminMembers() {
  const {
    paginatedMembers,
    isInitialTableLoad,
    isTableRefetching,
    error,
    fieldErrors,
    search,
    setSearch,
    filterStatus,
    setFilterStatus,
    showModal,
    editingMember,
    formData,
    memberPendingDelete,
    submitting,
    deletingMemberId,
    openAddModal,
    openEditModal,
    closeModal,
    handleInputChange,
    handleSaveMember,
    openDeleteDialog,
    closeDeleteDialog,
    handleDeleteMember,
    stats,
    loadMembers,
    currentPage,
    pageSize,
    totalPages,
    totalFilteredMembers,
    hasNextPage,
    hasPreviousPage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  } = useMembers();

  return (
    <div className="space-y-6 animate-fade-in">
      <MembersStats
        totalMembers={stats.totalMembers}
        activeMembers={stats.activeMembers}
      />

      <MembersToolbar
        search={search}
        onSearchChange={setSearch}
        filterStatus={filterStatus}
        onFilterStatusChange={setFilterStatus}
        onAddMember={openAddModal}
        onExport={() => {
          toast.info("Export will be connected in a future iteration.");
        }}
      />

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-destructive">{error}</p>
            <button
              type="button"
              className="text-xs font-medium text-destructive hover:underline"
              onClick={() => {
                void loadMembers();
              }}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <MembersTable
        members={paginatedMembers}
        totalMembers={totalFilteredMembers}
        currentPage={currentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        onPageChange={goToPage}
        onNextPage={goToNextPage}
        onPreviousPage={goToPreviousPage}
        deletingMemberId={deletingMemberId}
        onEdit={openEditModal}
        onDelete={openDeleteDialog}
        isInitialTableLoad={isInitialTableLoad}
        isTableRefetching={isTableRefetching}
      />

      <MemberFormModal
        open={showModal}
        isEditing={Boolean(editingMember)}
        formData={formData}
        fieldErrors={fieldErrors}
        submitting={submitting}
        onClose={closeModal}
        onChange={handleInputChange}
        onSubmit={handleSaveMember}
      />

      <MemberDeleteDialog
        open={Boolean(memberPendingDelete)}
        member={memberPendingDelete}
        deleting={deletingMemberId !== null}
        onClose={closeDeleteDialog}
        onConfirm={handleDeleteMember}
      />
    </div>
  );
}

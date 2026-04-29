import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdminPlans } from "../plans/hooks/useAdminPlans";
import { PlanRevenueCard } from "../plans/components/PlanRevenueCard";
import { PlanCard } from "../plans/components/PlanCard";
import { PlanFormModal } from "../plans/components/PlanFormModal";
import { PlanConfirmModal } from "../plans/components/PlanConfirmModal";
import { PlanNoticeModal } from "../plans/components/PlanNoticeModal";
import { PlansEmptyState } from "../plans/components/PlansEmptyState";

export default function AdminPlans() {
  const {
    plans,
    loading,
    saving,
    confirmLoading,
    planModalOpen,
    confirm,
    notice,
    editingId,
    name,
    price,
    duration,
    description,
    setName,
    setPrice,
    setDuration,
    setDescription,
    openCreateModal,
    openEditModal,
    submitPlan,
    requestTogglePlanStatus,
    requestDeletePlan,
    runConfirmAction,
    setConfirm,
    setNotice,
    closeModal,
  } = useAdminPlans();

  if (loading) {
    return <div className="text-muted-foreground">Loading plans...</div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Membership Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage pricing tiers and plan features
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          size="sm"
          className="text-xs gap-1.5 bg-primary text-primary-foreground"
        >
          <Plus className="w-3.5 h-3.5" />
          Create Plan
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {plans.map((plan) => (
          <PlanRevenueCard key={plan.id} plan={plan} />
        ))}
      </div>

      {plans.length === 0 ? (
        <PlansEmptyState />
      ) : (
        <div className="grid sm:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={openEditModal}
              onToggleStatus={requestTogglePlanStatus}
              onDelete={requestDeletePlan}
            />
          ))}
        </div>
      )}

      <PlanFormModal
        open={planModalOpen}
        editingId={editingId}
        name={name}
        price={price}
        duration={duration}
        description={description}
        saving={saving}
        onNameChange={setName}
        onPriceChange={setPrice}
        onDurationChange={setDuration}
        onDescriptionChange={setDescription}
        onSubmit={submitPlan}
        onClose={closeModal}
      />

      <PlanConfirmModal
        confirm={confirm}
        loading={confirmLoading}
        onConfirm={runConfirmAction}
        onCancel={() => setConfirm(null)}
      />

      <PlanNoticeModal notice={notice} onClose={() => setNotice(null)} />
    </div>
  );
}
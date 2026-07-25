import { useEffect, useState } from "react";
import { MembershipPlan } from "../types";
import {
    getAdminPlans,
    createAdminPlan,
    updateAdminPlan,
    deleteAdminPlan,
} from "../services/adminPlansApi";
import { usePlanForm } from "./usePlanForm";
import { usePlanDialogs } from "./usePlanDialogs";

export function useAdminPlans() {
    const [plans, setPlans] = useState<MembershipPlan[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);

    const {
        editingId,
        editingIsActive,
        name,
        price,
        duration,
        description,
        setEditingIsActive,
        setName,
        setPrice,
        setDuration,
        setDescription,
        resetForm,
        startEditing,
    } = usePlanForm();
    const {
        planModalOpen,
        confirm,
        notice,
        setPlanModalOpen,
        setConfirm,
        setNotice,
    } = usePlanDialogs();

    async function loadPlans(): Promise<void> {
        const data = await getAdminPlans();
        setPlans(data);
    }

    function openCreateModal() {
        resetForm();
        setPlanModalOpen(true);
    }

    function openEditModal(plan: MembershipPlan) {
        startEditing(plan);
        setPlanModalOpen(true);
    }

    async function submitPlan() {
        try {
            setSaving(true);

            if (editingId === null) {
                await createAdminPlan({
                    name,
                    price,
                    duration_days: duration,
                    description,
                });
            } else {
                await updateAdminPlan(editingId, {
                    name,
                    price,
                    duration_days: duration,
                    description,
                    is_active: editingIsActive,
                });
            }

            await loadPlans();

            setPlanModalOpen(false);
            resetForm();

            setNotice({
                title: editingId === null ? "Plan created" : "Plan updated",
                message:
                    editingId === null
                        ? "The membership plan was created successfully."
                        : "The membership plan was updated successfully.",
            });
        } catch {
            setNotice({
                title: "Action failed",
                message: "Something went wrong while saving the plan.",
                danger: true,
            });
        } finally {
            setSaving(false);
        }
    }

    function requestTogglePlanStatus(plan: MembershipPlan) {
        setConfirm({
            title: plan.is_active ? "Deactivate plan?" : "Activate plan?",
            message: plan.is_active
                ? `${plan.name} will no longer be available as an active membership plan.`
                : `${plan.name} will become available again as an active membership plan.`,
            confirmLabel: plan.is_active ? "Deactivate" : "Activate",
            danger: plan.is_active,
            action: async () => {
                await updateAdminPlan(plan.id, {
                    name: plan.name,
                    price: plan.price,
                    duration_days: String(plan.duration_days),
                    description: plan.description ?? "",
                    is_active: !plan.is_active,
                });

                await loadPlans();

                setNotice({
                    title: plan.is_active ? "Plan deactivated" : "Plan activated",
                    message: `${plan.name} was ${plan.is_active ? "deactivated" : "activated"} successfully.`,
                });
            },
        });
    }

    function requestDeletePlan(plan: MembershipPlan) {
        setConfirm({
            title: "Delete plan?",
            message: `${plan.name} will be permanently deleted. This action cannot be undone.`,
            confirmLabel: "Delete",
            danger: true,
            action: async () => {
                await deleteAdminPlan(plan.id);

                await loadPlans();

                setNotice({
                    title: "Plan deleted",
                    message: `${plan.name} was deleted successfully.`,
                });
            },
        });
    }

    async function runConfirmAction() {
        if (!confirm) return;

        try {
            setConfirmLoading(true);
            await confirm.action();
            setConfirm(null);
        } catch {
            setNotice({
                title: "Action failed",
                message: "Something went wrong. Please try again.",
                danger: true,
            });
        } finally {
            setConfirmLoading(false);
        }
    }

    function closeModal() {
        setPlanModalOpen(false);
        resetForm();
    }

    useEffect(() => {
        loadPlans()
            .catch(() => {
                setNotice({
                    title: "Failed to load plans",
                    message: "Could not connect to the plans API.",
                    danger: true,
                });
            })
            .finally(() => setLoading(false));
    }, []);

    return {
        // State
        plans,
        loading,
        saving,
        confirmLoading,
        planModalOpen,
        confirm,
        notice,
        editingId,
        editingIsActive,
        name,
        price,
        duration,
        description,

        // Setters
        setName,
        setPrice,
        setDuration,
        setDescription,
        setEditingIsActive,

        // Functions
        loadPlans,
        openCreateModal,
        openEditModal,
        submitPlan,
        requestTogglePlanStatus,
        requestDeletePlan,
        runConfirmAction,
        setConfirm,
        setNotice,
        closeModal,
    };
}

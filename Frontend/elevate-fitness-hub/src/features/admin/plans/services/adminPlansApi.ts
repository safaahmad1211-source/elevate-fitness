import { laravelAuthedRequest } from "@/lib/api/laravelClient";
import {
    AdminPlanPayload,
    AdminPlanUpdatePayload,
    MembershipPlan,
} from "../types";

export async function getAdminPlans(): Promise<MembershipPlan[]> {
    return laravelAuthedRequest<MembershipPlan[]>("/admin/plans");
}

export async function createAdminPlan(
    payload: AdminPlanPayload
): Promise<MembershipPlan> {
    return laravelAuthedRequest<MembershipPlan>("/admin/plans", {
        method: "POST",
        body: {
            name: payload.name,
            price: payload.price,
            duration_days: payload.duration_days,
            description: payload.description,
            is_active: true,
        },
    });
}

export async function updateAdminPlan(
    id: number,
    payload: AdminPlanUpdatePayload
): Promise<MembershipPlan> {
    return laravelAuthedRequest<MembershipPlan>(`/admin/plans/${id}`, {
        method: "PUT",
        body: payload,
    });
}

export async function deleteAdminPlan(id: number): Promise<void> {
    await laravelAuthedRequest(`/admin/plans/${id}`, {
        method: "DELETE",
        expectJson: false,
    });
}
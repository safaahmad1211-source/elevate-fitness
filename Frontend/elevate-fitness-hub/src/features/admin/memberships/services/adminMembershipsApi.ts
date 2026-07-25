import { laravelAuthedRequest } from "@/lib/api/laravelClient";
import {
    AdminMembershipPayload,
    AdminMembershipUpdatePayload,
    Membership,
} from "../types";

export async function getAdminMemberships(): Promise<Membership[]> {
    return laravelAuthedRequest<Membership[]>("/admin/memberships");
}

export async function createAdminMembership(
    payload: AdminMembershipPayload
): Promise<Membership> {
    return laravelAuthedRequest<Membership>("/admin/memberships", {
        method: "POST",
        body: payload,
    });
}

export async function updateAdminMembership(
    id: number,
    payload: AdminMembershipUpdatePayload
): Promise<Membership> {
    return laravelAuthedRequest<Membership>(`/admin/memberships/${id}`, {
        method: "PUT",
        body: payload,
    });
}

export async function deleteAdminMembership(id: number): Promise<void> {
    await laravelAuthedRequest(`/admin/memberships/${id}`, {
        method: "DELETE",
        expectJson: false,
    });
}
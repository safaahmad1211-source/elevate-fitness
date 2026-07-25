import { laravelAuthedRequest } from "@/lib/api/laravelClient";
import { MembershipPlan } from "@/features/admin/plans/types";

export type MembershipMemberOption = {
    id: number;
    full_name?: string;
    first_name?: string;
    last_name?: string;
    name?: string;
    email: string;
};

export async function getMembershipMemberOptions(): Promise<MembershipMemberOption[]> {
    return laravelAuthedRequest<MembershipMemberOption[]>("/admin/member-users");
}

export async function getMembershipPlanOptions(): Promise<MembershipPlan[]> {
    return laravelAuthedRequest<MembershipPlan[]>("/admin/plans");
}
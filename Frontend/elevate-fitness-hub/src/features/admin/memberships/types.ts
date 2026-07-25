export type MembershipStatus = "active" | "paused" | "expired" | "cancelled";

export type Membership = {
    id: number;
    user_id: number;
    membership_plan_id: number;
    status: MembershipStatus;
    start_date: string;
    end_date: string;
    auto_renew: boolean;
    user?: {
        id: number;
        first_name?: string;
        last_name?: string;
        email?: string;
    };
    plan?: {
        id: number;
        name: string;
        price?: number;
    };
};

export type AdminMembershipPayload = {
    user_id: number;
    membership_plan_id: number;
    status: MembershipStatus;
    start_date: string;
    end_date: string;
    auto_renew: boolean;
};

export type AdminMembershipUpdatePayload = AdminMembershipPayload;
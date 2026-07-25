export type MembershipPlan = {
    id: number;
    name: string;
    description: string | null;
    price: string;
    duration_days: number;
    is_active: boolean;
};

export type AdminPlanPayload = {
    name: string;
    price: string;
    duration_days: string;
    description: string;
};

export type AdminPlanUpdatePayload = AdminPlanPayload & {
    is_active: boolean;
};

export type ConfirmState = {
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
    action: () => Promise<void>;
};

export type NoticeState = {
    title: string;
    message: string;
    danger?: boolean;
};

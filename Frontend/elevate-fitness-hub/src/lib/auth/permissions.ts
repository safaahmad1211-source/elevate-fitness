export const PERMISSIONS = {
    MEMBERS_VIEW: "members.view",
    MEMBERS_CREATE: "members.create",
    MEMBERS_UPDATE: "members.update",
    MEMBERS_DELETE: "members.delete",
} as const;

export type Permission =
    (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
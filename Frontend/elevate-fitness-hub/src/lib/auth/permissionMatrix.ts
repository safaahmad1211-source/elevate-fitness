import type { AppRole } from "@/lib/auth/types";
import { PERMISSIONS, type Permission } from "./permissions";

export const ROLE_PERMISSION_MATRIX: Record<AppRole, Permission[]> = {
    admin: [
        PERMISSIONS.MEMBERS_VIEW,
        PERMISSIONS.MEMBERS_CREATE,
        PERMISSIONS.MEMBERS_UPDATE,
        PERMISSIONS.MEMBERS_DELETE,
    ],
    trainer: [],
    member: [],
};
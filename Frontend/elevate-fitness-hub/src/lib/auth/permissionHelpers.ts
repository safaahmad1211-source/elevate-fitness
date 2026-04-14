import type { AppRole } from "./types";
import { ROLE_PERMISSION_MATRIX } from "./permissionMatrix";
import type { Permission } from "./permissions";

export function getPermissionsForRole(role: AppRole | null): Permission[] {
    if (!role) return [];
    return ROLE_PERMISSION_MATRIX[role] ?? [];
}

export function hasPermission(
    role: AppRole | null,
    permission: Permission
): boolean {
    const permissions = getPermissionsForRole(role);
    return permissions.includes(permission);
}
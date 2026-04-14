import { useAuth } from "@/contexts/AuthContext";
import { hasPermission } from "./permissionHelpers";
import type { Permission } from "./permissions";

export function usePermissions() {
    const { role } = useAuth();

    function can(permission: Permission): boolean {
        return hasPermission(role, permission);
    }

    return {
        role,
        can,
    };
}
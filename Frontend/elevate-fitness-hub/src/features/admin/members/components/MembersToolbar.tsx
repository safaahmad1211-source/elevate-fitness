import { Download, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MemberStatusFilter } from "../types/member.types";
import { memberStatusFilters } from "../utils/member.utils";
import { usePermissions } from "@/lib/auth/usePermissions";
import { PERMISSIONS } from "@/lib/auth/permissions";

interface MembersToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  filterStatus: MemberStatusFilter;
  onFilterStatusChange: (value: MemberStatusFilter) => void;
  onAddMember: () => void;
  onExport?: () => void;
}

function formatFilterLabel(status: MemberStatusFilter): string {
  if (status === "All") {
    return status;
  }

  return status.charAt(0).toUpperCase() + status.slice(1);
}

export default function MembersToolbar({
  search,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  onAddMember,
  onExport,
}: MembersToolbarProps) {
  const { can } = usePermissions();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          className="h-10 gap-1.5 text-sm"
          onClick={onExport}
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>

        {can(PERMISSIONS.MEMBERS_CREATE) && (
          <Button
            size="sm"
            className="h-10 gap-1.5 bg-primary text-sm text-primary-foreground"
            onClick={onAddMember}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Member
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-10 border-border/50 bg-secondary/50 pl-9 text-base"
          />
        </div>

        <div className="flex gap-1.5">
          {memberStatusFilters.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => onFilterStatusChange(status)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${filterStatus === status
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
            >
              {formatFilterLabel(status)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
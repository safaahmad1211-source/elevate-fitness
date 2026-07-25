import { Button } from "@/components/ui/button";
import type { Member } from "../types/member.types";
import {
  formatDate,
  getMemberMembershipStatus,
  getMembershipStatusClass,
  getStatusClass,
  getInitials,
  toStatusLabel,
} from "../utils/member.utils";
import { formatPhoneNumberForDisplay } from "../utils/phone.utils";

interface MembersTableProps {
  members: Member[];
  totalMembers: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPreviousPage: () => void;
  deletingMemberId: number | null;
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
  isInitialTableLoad?: boolean;
  isTableRefetching?: boolean;
}

function getVisiblePages(currentPage: number, totalPages: number): Array<number | "..."> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

export default function MembersTable({
  members,
  totalMembers,
  currentPage,
  pageSize,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  onNextPage,
  onPreviousPage,
  deletingMemberId,
  onEdit,
  onDelete,
  isInitialTableLoad = false,
  isTableRefetching = false,
}: MembersTableProps) {
  const firstItemIndex = totalMembers === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItemIndex = totalMembers === 0 ? 0 : Math.min(currentPage * pageSize, totalMembers);
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="glass-card overflow-hidden">
      <div className="relative overflow-x-auto">
        {isTableRefetching && (
          <div
            className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center bg-background/45 pt-20 backdrop-blur-[1px]"
            aria-hidden
          >
            <span className="rounded-md border border-border/50 bg-background/80 px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
              Updating…
            </span>
          </div>
        )}
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left p-4 metric-label">Member</th>
              <th className="text-left p-4 metric-label hidden sm:table-cell">
                Phone
              </th>
              <th className="text-left p-4 metric-label hidden md:table-cell">
                Gender
              </th>
              <th className="text-left p-4 metric-label">Status</th>
              <th className="text-left p-4 metric-label hidden lg:table-cell">
                Membership
              </th>
              <th className="text-left p-4 metric-label hidden lg:table-cell">
                Birth Date
              </th>
              <th className="text-left p-4 metric-label hidden xl:table-cell">
                Created
              </th>
              <th className="text-right p-4 metric-label">Actions</th>
            </tr>
          </thead>

          <tbody>
            {isInitialTableLoad && members.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  Loading members…
                </td>
              </tr>
            ) : (
              <>
            {members.map((member) => {
              const membershipStatus = getMemberMembershipStatus(member);

              return (
                <tr
                  key={member.id}
                  className="border-b border-border/30 hover:bg-secondary/20 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                        {getInitials(member.full_name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{member.full_name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 hidden sm:table-cell text-sm text-muted-foreground">
                    {formatPhoneNumberForDisplay(member.phone)}
                  </td>

                  <td className="p-4 hidden md:table-cell text-sm text-muted-foreground">
                    {member.gender ?? "—"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${getStatusClass(
                        member.status
                      )}`}
                    >
                      {toStatusLabel(member.status)}
                    </span>
                  </td>

                  <td className="p-4 hidden lg:table-cell">
                    {membershipStatus ? (
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${getMembershipStatusClass(
                          membershipStatus
                        )}`}
                      >
                        {toStatusLabel(membershipStatus)}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">No membership</span>
                    )}
                  </td>

                  <td className="p-4 hidden lg:table-cell text-sm text-muted-foreground">
                    {formatDate(member.birth_date)}
                  </td>

                  <td className="p-4 hidden xl:table-cell text-sm text-muted-foreground">
                    {formatDate(member.created_at)}
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onEdit(member)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={deletingMemberId === member.id}
                        onClick={() => onDelete(member)}
                      >
                        {deletingMemberId === member.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {members.length === 0 && !isInitialTableLoad && (
              <tr>
                <td
                  colSpan={8}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  No members found for the current search/filter.
                </td>
              </tr>
            )}
              </>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between p-4 border-t border-border/30">
        <p className="text-sm text-muted-foreground">
          Showing {firstItemIndex}-{lastItemIndex} of {totalMembers} members
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2"
            disabled={!hasPreviousPage}
            onClick={onPreviousPage}
          >
            Prev
          </Button>
          {visiblePages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="w-8 h-8 inline-flex items-center justify-center text-muted-foreground"
                >
                  ...
                </span>
              );
            }

            return (
              <Button
                key={page}
                type="button"
                variant={currentPage === page ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            );
          })}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2"
            disabled={!hasNextPage}
            onClick={onNextPage}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

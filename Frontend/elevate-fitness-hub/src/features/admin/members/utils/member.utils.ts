import type {
  Member,
  MemberStatus,
  MemberStatusFilter,
} from "../types/member.types";

export const memberStatusFilters: MemberStatusFilter[] = [
  "All",
  "active",
  "inactive",
  "frozen",
  "pending",
];

export const statusStyles: Record<MemberStatus, string> = {
  active: "text-success bg-success/10",
  inactive: "text-muted-foreground bg-secondary",
  expired: "text-destructive bg-destructive/10",
  frozen: "text-warning bg-warning/10",
  pending: "text-info bg-info/10",
};

export const membershipStatusStyles: Record<string, string> = {
  active: "text-success bg-success/10",
  inactive: "text-muted-foreground bg-secondary",
  frozen: "text-warning bg-warning/10",
};

export function formatDate(date: string | null | undefined): string {
  if (!date) {
    return "—";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }

  return parsed.toLocaleDateString();
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
}

export function toStatusLabel(status: string | null | undefined): string {
  if (!status) {
    return "—";
  }

  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export function getStatusClass(status: string | null | undefined): string {
  const normalizedStatus = (status ?? "").toLowerCase() as MemberStatus;
  return statusStyles[normalizedStatus] ?? "text-muted-foreground bg-secondary";
}

export function getMembershipStatusClass(status: string | null | undefined): string {
  const normalizedStatus = (status ?? "").toLowerCase();
  return membershipStatusStyles[normalizedStatus] ?? "text-muted-foreground bg-secondary";
}

export function getMemberMembershipStatus(member: Member): string | null {
  return (
    member.current_membership_status ??
    member.membership_status ??
    member.membership?.status ??
    null
  );
}

export function filterMembers(
  members: Member[],
  search: string,
  filterStatus: MemberStatusFilter
): Member[] {
  const normalizedSearch = search.trim().toLowerCase();
  const normalizedFilter = filterStatus.toLowerCase();

  return members.filter((member) => {
    const matchesSearch =
      member.full_name.toLowerCase().includes(normalizedSearch) ||
      member.email.toLowerCase().includes(normalizedSearch) ||
      (member.phone ?? "").toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      normalizedFilter === "all" ||
      (member.status ?? "").toLowerCase() === normalizedFilter;

    return matchesSearch && matchesStatus;
  });
}

export function getMembersStats(members: Member[]) {
  const totalMembers = members.length;
  const activeMembers = members.filter(
    (member) => (member.status ?? "").toLowerCase() === "active"
  ).length;

  return {
    totalMembers,
    activeMembers,
  };
}

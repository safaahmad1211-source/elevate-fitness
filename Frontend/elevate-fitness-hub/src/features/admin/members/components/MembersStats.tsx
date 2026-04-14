interface MembersStatsProps {
  totalMembers: number;
  activeMembers: number;
}

export default function MembersStats({
  totalMembers,
  activeMembers,
}: MembersStatsProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold font-display">Members</h2>
      <p className="text-sm text-muted-foreground mt-1">
        {totalMembers} total members • {activeMembers} active
      </p>
    </div>
  );
}

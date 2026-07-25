import { MembershipPlan } from "../types";
import { formatMonthlyPrice } from "../utils";

type PlanRevenueCardProps = {
    plan: MembershipPlan;
};

export function PlanRevenueCard({ plan }: PlanRevenueCardProps) {
    return (
        <div className="glass-card p-5">
            <p className="metric-label">{plan.name} Revenue</p>
            <p className="text-2xl font-bold font-display mt-1">$0</p>
            <p className="text-2xs text-muted-foreground mt-0.5">
                0 members × {formatMonthlyPrice(plan.price)}/mo
            </p>
        </div>
    );
}

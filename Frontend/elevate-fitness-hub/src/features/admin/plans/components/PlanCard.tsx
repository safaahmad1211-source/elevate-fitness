import { Check, Edit2, Users, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MembershipPlan } from "../types";
import { getPlanFeatures, formatMonthlyPrice } from "../utils";

type PlanCardProps = {
    plan: MembershipPlan;
    onEdit: (plan: MembershipPlan) => void;
    onToggleStatus: (plan: MembershipPlan) => void;
    onDelete: (plan: MembershipPlan) => void;
};

export function PlanCard({
    plan,
    onEdit,
    onToggleStatus,
    onDelete,
}: PlanCardProps) {
    const features = getPlanFeatures(plan.description);

    return (
        <div
            className={`glass-card p-6 flex flex-col ${!plan.is_active ? "opacity-60" : ""
                }`}
        >
            <div className="flex justify-between mb-4">
                <div>
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    <div className="mt-2">
                        <span className="text-3xl font-bold">
                            {formatMonthlyPrice(plan.price)}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onEdit(plan)}
                >
                    <Edit2 className="w-4 h-4" />
                </Button>
            </div>

            <div className="flex items-center gap-2 text-xs mb-4">
                <Users className="w-3 h-3" />
                <span>0 active members</span>

                <span
                    className={`ml-auto px-2 py-1 rounded ${plan.is_active
                            ? "bg-green-500/10 text-green-500"
                            : "bg-muted text-muted-foreground"
                        }`}
                >
                    {plan.is_active ? "Active" : "Inactive"}
                </span>
            </div>

            <ul className="space-y-2 flex-1 mb-5">
                {features.length > 0 ? (
                    features.map((feature, index) => (
                        <li key={index} className="flex gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-500 shrink-0" />
                            {feature}
                        </li>
                    ))
                ) : (
                    <li className="text-sm text-muted-foreground">
                        No features added yet.
                    </li>
                )}
            </ul>

            <div className="pt-4 border-t border-border/30 flex gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => onEdit(plan)}
                >
                    Edit
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => onToggleStatus(plan)}
                >
                    {plan.is_active ? "Deactivate" : "Activate"}
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    className="text-xs text-destructive border-destructive/20"
                    onClick={() => onDelete(plan)}
                >
                    <Trash2 className="w-3.5 h-3.5" />
                </Button>
            </div>
        </div>
    );
}

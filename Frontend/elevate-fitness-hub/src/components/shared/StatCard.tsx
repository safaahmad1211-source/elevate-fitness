import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon?: ReactNode;
  trend?: ReactNode;
}

export default function StatCard({ label, value, change, changeType = "neutral", icon, trend }: StatCardProps) {
  return (
    <div className="glass-card p-5 group hover:border-border/80 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <p className="metric-label">{label}</p>
        {icon && (
          <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center text-primary/70 group-hover:text-primary group-hover:bg-primary/12 transition-colors">
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="stat-value">{value}</p>
          {change && (
            <p className={`text-xs mt-1.5 font-medium flex items-center gap-1 ${
              changeType === "positive" ? "text-success" : changeType === "negative" ? "text-destructive" : "text-muted-foreground"
            }`}>
              {changeType === "positive" && <span className="inline-block w-0 h-0 border-l-[3px] border-r-[3px] border-b-[5px] border-l-transparent border-r-transparent border-b-success" />}
              {changeType === "negative" && <span className="inline-block w-0 h-0 border-l-[3px] border-r-[3px] border-t-[5px] border-l-transparent border-r-transparent border-t-destructive" />}
              {change}
            </p>
          )}
        </div>
        {trend}
      </div>
    </div>
  );
}

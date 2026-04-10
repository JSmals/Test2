import { cn } from "@/lib/utils";
import type { Severity } from "@/data/portfolioData";

export function RiskBadge({ severity }: { severity: Severity | "none" }) {
  const colors: Record<string, string> = {
    none: "bg-success/10 text-success",
    Low: "bg-success/10 text-success",
    Medium: "bg-warning/10 text-warning-foreground",
    High: "bg-risk-high/10 text-risk-high",
  };
  const labels: Record<string, string> = {
    none: "No risks",
    Low: "Low",
    Medium: "Medium",
    High: "High",
  };
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      colors[severity]
    )}>
      <span className={cn(
        "w-1.5 h-1.5 rounded-full mr-1.5",
        {
          "bg-success": severity === "none" || severity === "Low",
          "bg-warning": severity === "Medium",
          "bg-risk-high": severity === "High",
        }
      )} />
      {labels[severity]}
    </span>
  );
}

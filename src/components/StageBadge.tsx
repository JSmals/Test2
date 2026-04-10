import { FundingStage } from "@/data/portfolioData";

export function StageBadge({ stage }: { stage: FundingStage }) {
  return (
    <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
      {stage}
    </span>
  );
}

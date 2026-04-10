import { RAGStatus } from "@/data/portfolioData";

const ragColors: Record<RAGStatus, string> = {
  Green: "bg-rag-green",
  Amber: "bg-rag-amber",
  Red: "bg-rag-red",
};

export function RAGBadge({ status, size = "sm" }: { status: RAGStatus; size?: "sm" | "md" }) {
  const sizeClass = size === "md" ? "h-3 w-3" : "h-2.5 w-2.5";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`inline-block rounded-full ${ragColors[status]} ${sizeClass}`} />
      <span className="text-xs font-medium text-body">{status}</span>
    </span>
  );
}

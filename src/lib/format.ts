export function formatCurrency(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (compact && Math.abs(value) >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export function runwayColor(months: number): string {
  if (months >= 12) return "text-rag-green";
  if (months >= 6) return "text-rag-amber";
  return "text-rag-red";
}

export function runwayBgColor(months: number): string {
  if (months >= 12) return "bg-rag-green";
  if (months >= 6) return "bg-rag-amber";
  return "bg-rag-red";
}

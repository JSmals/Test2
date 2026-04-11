import { Link } from "react-router-dom";
import { Company, ecosystemColors, Ecosystem } from "@/data/portfolioData";
import { RAGBadge } from "./RAGBadge";
import { StageBadge } from "./StageBadge";
import { formatCurrency, runwayColor } from "@/lib/format";
import { Building2 } from "lucide-react";

export function CompanyCard({ company }: { company: Company }) {
  const c = company;
  return (
    <Link
      to={`/company/${c.id}`}
      className="group block rounded-lg border border-border bg-card p-5 transition-colors hover:bg-secondary"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-heading text-sm">{c.name}</h3>
            <p className="text-xs text-muted-foreground">{c.sector}</p>
          </div>
        </div>
        <RAGBadge status={c.ragStatus} dotOnly />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <StageBadge stage={c.stage} />
        {c.ecosystem && (
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
            style={{ backgroundColor: ecosystemColors[c.ecosystem as Ecosystem] || "#888" }}
          >
            {c.ecosystem}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <Metric label="MRR" value={formatCurrency(c.mrr, true)} />
        <Metric label="ARR" value={formatCurrency(c.arr, true)} />
        <Metric label="Gross Margin" value={`${c.grossMargin}%`} />
        <Metric label="EBITDA" value={formatCurrency(c.ebitda, true)} negative={c.ebitda < 0} />
        <Metric label="Cash" value={formatCurrency(c.cash, true)} />
        <div>
          <p className="text-muted-foreground mb-0.5">Runway</p>
          <p className={`font-semibold ${runwayColor(c.runway)}`}>
            {c.runway >= 99 ? "∞" : `${c.runway} mo`}
          </p>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-muted-foreground">
        Updated {c.lastUpdate}
      </p>
    </Link>
  );
}

function Metric({ label, value, negative }: { label: string; value: string; negative?: boolean }) {
  return (
    <div>
      <p className="text-muted-foreground mb-0.5">{label}</p>
      <p className={`font-semibold ${negative ? "text-rag-red" : "text-heading"}`}>{value}</p>
    </div>
  );
}
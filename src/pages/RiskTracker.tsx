import { Link } from "react-router-dom";
import { getHighestRiskSeverity } from "@/data/portfolioData";
import { useCompanies } from "@/context/CompanyContext";
import { RiskBadge } from "@/components/RiskBadge";
import { RAGBadge } from "@/components/RAGBadge";
import { cn } from "@/lib/utils";
import { ShieldAlert, ArrowLeft } from "lucide-react";

const RiskTracker = () => {
  const { companies, riskFlags } = useCompanies();
  const openRisks = riskFlags
    .filter(r => r.status === "Open")
    .sort((a, b) => {
      const sev = { High: 0, Medium: 1, Low: 2 };
      return (sev[a.severity] ?? 2) - (sev[b.severity] ?? 2);
    });

  const highCount = openRisks.filter(r => r.severity === "High").length;
  const mediumCount = openRisks.filter(r => r.severity === "Medium").length;
  const lowCount = openRisks.filter(r => r.severity === "Low").length;

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-heading mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-risk-high/10">
          <ShieldAlert className="h-5 w-5 text-risk-high" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-heading">Risk Monitor</h1>
          <p className="text-sm text-muted-foreground">{openRisks.length} open risk flags across portfolio</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-lg border border-risk-high/30 bg-risk-high/5 p-4">
          <p className="text-xs text-muted-foreground mb-1">High</p>
          <p className="text-2xl font-bold text-risk-high">{highCount}</p>
        </div>
        <div className="rounded-lg border border-warning/30 bg-warning/5 p-4">
          <p className="text-xs text-muted-foreground mb-1">Medium</p>
          <p className="text-2xl font-bold text-warning-foreground">{mediumCount}</p>
        </div>
        <div className="rounded-lg border border-success/30 bg-success/5 p-4">
          <p className="text-xs text-muted-foreground mb-1">Low</p>
          <p className="text-2xl font-bold text-success">{lowCount}</p>
        </div>
      </div>

      {/* All risks table */}
      <div className="rounded-lg border border-border overflow-hidden mb-10">
        <div className="px-5 py-3 bg-secondary/50 border-b border-border">
          <h2 className="text-sm font-semibold text-heading">All Open Risks</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Company</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Type</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Severity</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Description</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Date</th>
            </tr>
          </thead>
          <tbody>
            {openRisks.map((risk) => {
              const company = companies.find(c => c.id === risk.companyId);
              return (
                <tr
                  key={risk.id}
                  className={cn(
                    "border-b last:border-0 hover:bg-muted/30 transition-colors",
                    risk.severity === "High" && "bg-risk-high/[0.03]"
                  )}
                >
                  <td className="p-3">
                    <Link
                      to={`/company/${risk.companyId}`}
                      className="font-medium text-heading hover:underline"
                    >
                      {company?.name}
                    </Link>
                  </td>
                  <td className="p-3 text-body">{risk.type}</td>
                  <td className="p-3"><RiskBadge severity={risk.severity} /></td>
                  <td className="p-3 text-body">{risk.description}</td>
                  <td className="p-3 text-muted-foreground whitespace-nowrap">{risk.dateCreated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Per company breakdown */}
      <h2 className="text-sm font-semibold text-heading mb-4">Per bedrijf</h2>
      {companies.map(c => {
        const companyRisks = openRisks.filter(r => r.companyId === c.id);
        const highest = getHighestRiskSeverity(c.id);
        return (
          <div key={c.id} className="mb-4 rounded-lg border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-secondary/50 border-b border-border">
              <div className="flex items-center gap-3">
                <Link to={`/company/${c.id}`} className="font-semibold text-sm text-heading hover:underline">
                  {c.name}
                </Link>
                <RAGBadge status={c.ragStatus} />
              </div>
              <div className="flex items-center gap-3">
                <RiskBadge severity={highest} />
                <span className="text-xs text-muted-foreground">{companyRisks.length} risk{companyRisks.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
            {companyRisks.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">No open risks.</p>
            ) : (
              <table className="w-full text-sm">
                <tbody>
                  {companyRisks.map(r => (
                    <tr key={r.id} className="border-b border-border last:border-0">
                      <td className="p-3 w-28"><RiskBadge severity={r.severity} /></td>
                      <td className="p-3 text-xs text-muted-foreground w-24">{r.type}</td>
                      <td className="p-3 text-body">{r.description}</td>
                      <td className="p-3 text-xs text-muted-foreground whitespace-nowrap">{r.dateCreated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RiskTracker;

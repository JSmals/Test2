import { CompanyCard } from "@/components/CompanyCard";
import { BarChart3, ShieldAlert, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useCompanies } from "@/context/CompanyContext";

const Index = () => {
  const { companies } = useCompanies();
  const totalArr = companies.reduce((s, c) => s + c.arr, 0);
  const totalCash = companies.reduce((s, c) => s + c.cash, 0);
  const greenCount = companies.filter(c => c.ragStatus === "Green").length;
  const amberCount = companies.filter(c => c.ragStatus === "Amber").length;
  const redCount = companies.filter(c => c.ragStatus === "Red").length;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-heading">Portfolio Overview</h1>
            <p className="text-sm text-muted-foreground">{companies.length} companies</p>
          </div>
        </div>
        <Link
          to="/add-company"
          className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          Bedrijf toevoegen
        </Link>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total ARR" value={`$${(totalArr / 1_000_000).toFixed(1)}M`} />
        <StatCard label="Total Cash" value={`$${(totalCash / 1_000_000).toFixed(1)}M`} />
        <div className="rounded-lg border border-border bg-card p-4 flex flex-col gap-2">
          <p className="text-xs text-muted-foreground">RAG Status</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm font-semibold text-rag-green">
              <span className="h-2 w-2 rounded-full bg-rag-green" /> {greenCount}
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold text-rag-amber">
              <span className="h-2 w-2 rounded-full bg-rag-amber" /> {amberCount}
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold text-rag-red">
              <span className="h-2 w-2 rounded-full bg-rag-red" /> {redCount}
            </span>
          </div>
          <Link
            to="/risks"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-rag-red hover:underline mt-1"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            View Risk Tracker
          </Link>
        </div>
        <StatCard label="Companies" value={String(companies.length)} />
      </div>

      {/* Company grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {companies.map(c => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>
    </div>
  );
};

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-lg font-bold text-heading">{value}</p>
    </div>
  );
}

export default Index;

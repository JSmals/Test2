import { useState } from "react";
import { CompanyCard } from "@/components/CompanyCard";
import { BarChart3, ShieldAlert, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useCompanies } from "@/context/CompanyContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Ecosystem, ecosystemLabels, ecosystemColors, portfolioConfig } from "@/data/portfolioData";
import { formatCurrency } from "@/lib/format";

const ecosystems: Ecosystem[] = ["LSH", "Earth", "NDS"];

const Index = () => {
  const { companies } = useCompanies();
  const [activeFilter, setActiveFilter] = useState<Ecosystem | "all">("all");

  const filteredCompanies = activeFilter === "all"
    ? companies
    : companies.filter(c => c.ecosystem === activeFilter);

  const totalInvested = companies.reduce((s, c) => s + (c.invested || 0), 0);
  const remainingBudget = portfolioConfig.totalFundSize - totalInvested;

  const greenCount = filteredCompanies.filter(c => c.ragStatus === "Green").length;
  const amberCount = filteredCompanies.filter(c => c.ragStatus === "Amber").length;
  const redCount = filteredCompanies.filter(c => c.ragStatus === "Red").length;

  // Group invested amount by ecosystem (always show all for pie chart)
  const ecosystemData = companies.reduce<Record<string, number>>((acc, c) => {
    const eco = c.ecosystem || "NDS";
    acc[eco] = (acc[eco] || 0) + (c.invested || 0);
    return acc;
  }, {});

  const pieData = Object.entries(ecosystemData).map(([key, value]) => ({
    name: ecosystemLabels[key as Ecosystem] || key,
    shortName: key,
    value,
  }));

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-heading">Portfolio Overview</h1>
            <p className="text-sm text-muted-foreground">
              {filteredCompanies.length} {activeFilter === "all" ? "bedrijven" : `bedrijven in ${activeFilter}`}
            </p>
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
        <StatCard label="Portfolio bedrijven" value={String(filteredCompanies.length)} />
        <StatCard label="Totaal geïnvesteerd" value={formatCurrency(totalInvested, true)} />
        <StatCard label="Nog te investeren" value={formatCurrency(remainingBudget, true)} />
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
      </div>

      {/* Pie chart — investering per ecosysteem */}
      <div className="rounded-lg border border-border bg-card p-6 mb-8">
        <h2 className="text-sm font-semibold text-heading mb-4">Investering per ecosysteem</h2>
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
                nameKey="name"
                label={({ shortName, percent }) =>
                  `${shortName} (${(percent * 100).toFixed(0)}%)`
                }
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.shortName}
                    fill={ecosystemColors[entry.shortName as Ecosystem] || "#888"}
                    opacity={activeFilter === "all" || activeFilter === entry.shortName ? 1 : 0.25}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value, true)}
              />
              <Legend
                formatter={(value: string) => (
                  <span className="text-xs text-body">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Ecosystem breakdown table */}
          <div className="w-full lg:w-auto lg:min-w-[240px]">
            {pieData.map((eco) => (
              <div key={eco.shortName} className="flex items-center justify-between gap-4 py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: ecosystemColors[eco.shortName as Ecosystem] }}
                  />
                  <span className="text-sm text-heading font-medium">{eco.shortName}</span>
                </div>
                <span className="text-sm font-semibold text-heading">{formatCurrency(eco.value, true)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 pt-3 mt-1">
              <span className="text-sm font-semibold text-heading">Totaal</span>
              <span className="text-sm font-bold text-heading">{formatCurrency(totalInvested, true)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ecosystem filter */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs text-muted-foreground mr-1">Filter:</span>
        <button
          onClick={() => setActiveFilter("all")}
          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            activeFilter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-heading"
          }`}
        >
          Alle
        </button>
        {ecosystems.map((eco) => (
          <button
            key={eco}
            onClick={() => setActiveFilter(activeFilter === eco ? "all" : eco)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              activeFilter === eco
                ? "text-white"
                : "bg-secondary text-muted-foreground hover:text-heading"
            }`}
            style={activeFilter === eco ? { backgroundColor: ecosystemColors[eco] } : undefined}
          >
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: ecosystemColors[eco] }}
            />
            {eco}
          </button>
        ))}
      </div>

      {/* Company grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredCompanies.map(c => (
          <CompanyCard key={c.id} company={c} />
        ))}
        {filteredCompanies.length === 0 && (
          <p className="text-sm text-muted-foreground col-span-full py-8 text-center">
            Geen bedrijven gevonden in dit ecosysteem.
          </p>
        )}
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
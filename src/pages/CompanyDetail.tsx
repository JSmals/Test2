import { useParams, Link } from "react-router-dom";
import { useCompanies } from "@/context/CompanyContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RAGBadge } from "@/components/RAGBadge";
import { StageBadge } from "@/components/StageBadge";
import { formatCurrency, runwayColor, runwayBgColor } from "@/lib/format";
import { ArrowLeft, Building2 } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const CompanyDetail = () => {
  const { id } = useParams();
  const { companies } = useCompanies();
  const company = companies.find(c => c.id === id);

  if (!company) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Company not found.</p>
        <Link to="/" className="text-primary underline mt-2 inline-block">Back to portfolio</Link>
      </div>
    );
  }

  const c = company;

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-heading mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <Building2 className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-heading">{c.name}</h1>
            <StageBadge stage={c.stage} />
            <RAGBadge status={c.ragStatus} size="md" />
          </div>
          <p className="text-sm text-muted-foreground">{c.sector} · Updated {c.lastUpdate}</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="financials" className="w-full">
        <TabsList className="sticky top-0 z-10 bg-background flex flex-wrap h-auto gap-1 p-1 mb-6">
          {["Financials", "Team", "Strategy", "Risks", "Opportunities", "Milestones", "Actions", "Plan Variance", "Other", "Conclusion"].map(tab => (
            <TabsTrigger key={tab} value={tab.toLowerCase().replace(" ", "-")} className="text-xs px-3 py-1.5">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* FINANCIALS */}
        <TabsContent value="financials" className="space-y-6">
          {/* Key metrics */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <MetricCard label="MRR" value={formatCurrency(c.mrr, true)} />
            <MetricCard label="Gross Margin" value={`${c.grossMargin}%`} />
            <MetricCard label="EBITDA" value={formatCurrency(c.ebitda, true)} negative={c.ebitda < 0} />
            <MetricCard label="Cash" value={formatCurrency(c.cash, true)} />
            <div className="rounded-lg border border-border p-3">
              <p className="text-[11px] text-muted-foreground mb-1">Runway</p>
              <p className={`text-lg font-bold ${runwayColor(c.runway)}`}>
                {c.runway >= 99 ? "∞" : `${c.runway} months`}
              </p>
            </div>
          </div>

          {/* Runway bar */}
          {c.runway < 99 && (
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground mb-2">Runway Timeline</p>
              <div className="h-4 w-full rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full ${runwayBgColor(c.runway)} transition-all`}
                  style={{ width: `${Math.min(c.runway / 24 * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>0 mo</span><span>6 mo</span><span>12 mo</span><span>18 mo</span><span>24 mo</span>
              </div>
            </div>
          )}

          {/* P&L table */}
          <div className="rounded-lg border border-border overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 font-medium text-muted-foreground">Period</th>
                  {c.financials.map(f => <th key={f.month} className="text-right p-3 font-medium text-muted-foreground">{f.month}</th>)}
                </tr>
              </thead>
              <tbody>
                <PLRow label="Revenue" values={c.financials.map(f => f.revenue)} />
                <PLRow label="COGS" values={c.financials.map(f => -f.cogs)} negative />
                <PLRow label="Gross Profit" values={c.financials.map(f => f.grossProfit)} bold />
                <PLRow label="OpEx" values={c.financials.map(f => -f.opex)} negative />
                <PLRow label="EBITDA" values={c.financials.map(f => f.ebitda)} bold />
                <PLRow label="Cash" values={c.financials.map(f => f.cash)} />
              </tbody>
            </table>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs font-medium text-heading mb-3">Revenue & EBITDA Trend</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={c.financials}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="revenue" name="Revenue" fill="#2E7D52" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="ebitda" name="EBITDA" fill={c.ebitda < 0 ? "#D32F2F" : "#4CAF50"} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs font-medium text-heading mb-3">Cash Balance</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={c.financials}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={v => `$${(v/1000000).toFixed(1)}M`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Line type="monotone" dataKey="cash" name="Cash" stroke="#2E7D52" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        {/* TEAM */}
        <TabsContent value="team" className="space-y-4">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Department</th>
                  <th className="text-right p-3 font-medium text-muted-foreground text-xs">Headcount</th>
                  <th className="text-right p-3 font-medium text-muted-foreground text-xs">Open Roles</th>
                </tr>
              </thead>
              <tbody>
                {c.team.map(t => (
                  <tr key={t.department} className="border-b border-border last:border-0">
                    <td className="p-3 text-heading">{t.department}</td>
                    <td className="p-3 text-right font-medium">{t.headcount}</td>
                    <td className="p-3 text-right">{t.openRoles > 0 ? <span className="text-primary font-medium">{t.openRoles}</span> : "—"}</td>
                  </tr>
                ))}
                <tr className="bg-secondary/30">
                  <td className="p-3 font-semibold text-heading">Total</td>
                  <td className="p-3 text-right font-bold">{c.team.reduce((s, t) => s + t.headcount, 0)}</td>
                  <td className="p-3 text-right font-bold text-primary">{c.team.reduce((s, t) => s + t.openRoles, 0)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-heading mb-2">Key Hires & Changes</h3>
            <ul className="list-disc list-inside text-sm text-body space-y-1">
              {c.keyHires.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>
        </TabsContent>

        {/* STRATEGY */}
        <TabsContent value="strategy" className="space-y-4">
          <div className="rounded-lg border border-border p-5">
            <h3 className="text-sm font-semibold text-heading mb-2">Strategic Focus</h3>
            <p className="text-sm text-body">{c.strategy}</p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h3 className="text-sm font-semibold text-heading mb-2">Key Initiatives</h3>
            <ul className="list-disc list-inside text-sm text-body space-y-1">
              {c.initiatives.map((init, i) => <li key={i}>{init}</li>)}
            </ul>
          </div>
        </TabsContent>

        {/* RISKS */}
        <TabsContent value="risks">
          <div className="space-y-3">
            {c.risks.map((r, i) => (
              <div key={i} className="rounded-lg border border-border p-4 flex items-start gap-3">
                <SeverityBadge severity={r.severity} />
                <p className="text-sm text-body">{r.description}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* OPPORTUNITIES */}
        <TabsContent value="opportunities">
          <div className="space-y-3">
            {c.opportunities.map((o, i) => (
              <div key={i} className="rounded-lg border border-border p-4">
                <p className="text-sm text-body">{o.description}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* MILESTONES */}
        <TabsContent value="milestones">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Milestone</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Target Date</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
                </tr>
              </thead>
              <tbody>
                {c.milestones.map((m, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="p-3 text-heading">{m.title}</td>
                    <td className="p-3 text-body">{m.targetDate}</td>
                    <td className="p-3"><MilestoneStatusBadge status={m.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ACTIONS */}
        <TabsContent value="actions">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Action</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Owner</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {c.actions.map((a, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="p-3 text-heading">{a.action}</td>
                    <td className="p-3 text-body">{a.owner}</td>
                    <td className="p-3 text-body">{a.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* PLAN VARIANCE */}
        <TabsContent value="plan-variance" className="space-y-4">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs">Metric</th>
                  <th className="text-right p-3 font-medium text-muted-foreground text-xs">Actual</th>
                  <th className="text-right p-3 font-medium text-muted-foreground text-xs">Plan</th>
                  <th className="text-right p-3 font-medium text-muted-foreground text-xs">Variance</th>
                </tr>
              </thead>
              <tbody>
                {c.planComparison.map((p, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="p-3 font-medium text-heading">{p.metric}</td>
                    <td className="p-3 text-right">{formatCurrency(p.actual, true)}</td>
                    <td className="p-3 text-right text-muted-foreground">{formatCurrency(p.plan, true)}</td>
                    <td className={`p-3 text-right font-medium ${p.variance >= 0 ? "text-rag-green" : "text-rag-red"}`}>
                      {p.variance >= 0 ? "+" : ""}{p.variance.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h3 className="text-sm font-semibold text-heading mb-2">Commentary</h3>
            <p className="text-sm text-body">{c.planCommentary}</p>
          </div>
        </TabsContent>

        {/* OTHER */}
        <TabsContent value="other">
          <div className="rounded-lg border border-border p-5">
            <p className="text-sm text-body">{c.otherNotes}</p>
          </div>
        </TabsContent>

        {/* CONCLUSION */}
        <TabsContent value="conclusion" className="space-y-4">
          <div className="rounded-lg border border-border p-5">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-sm font-semibold text-heading">Overall Assessment</h3>
              <RAGBadge status={c.conclusionRAG} size="md" />
            </div>
            <p className="text-sm text-body">{c.conclusion}</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

function MetricCard({ label, value, negative }: { label: string; value: string; negative?: boolean }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-[11px] text-muted-foreground mb-1">{label}</p>
      <p className={`text-lg font-bold ${negative ? "text-rag-red" : "text-heading"}`}>{value}</p>
    </div>
  );
}

function PLRow({ label, values, bold, negative }: { label: string; values: number[]; bold?: boolean; negative?: boolean }) {
  return (
    <tr className="border-b border-border last:border-0">
      <td className={`p-3 ${bold ? "font-semibold text-heading" : "text-body"}`}>{label}</td>
      {values.map((v, i) => (
        <td key={i} className={`p-3 text-right ${bold ? "font-semibold" : ""} ${negative || v < 0 ? "text-rag-red" : "text-heading"}`}>
          {formatCurrency(Math.abs(v), true)}
        </td>
      ))}
    </tr>
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  const colors: Record<string, string> = {
    High: "bg-rag-red/10 text-rag-red",
    Medium: "bg-rag-amber/10 text-rag-amber",
    Low: "bg-primary/10 text-primary",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${colors[severity] || ""}`}>
      {severity}
    </span>
  );
}

function MilestoneStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    "On track": "bg-primary/10 text-primary",
    "At risk": "bg-rag-amber/10 text-rag-amber",
    "Delayed": "bg-rag-red/10 text-rag-red",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[status] || ""}`}>
      {status}
    </span>
  );
}

export default CompanyDetail;

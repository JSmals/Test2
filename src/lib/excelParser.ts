import * as XLSX from "xlsx";
import type {
  Company,
  FundingStage,
  RAGStatus,
  Ecosystem,
  Severity,
  MilestoneStatus,
  FinancialMonth,
  TeamMember,
  Risk,
  Opportunity,
  Milestone,
  ActionItem,
  PlanComparison,
} from "@/data/portfolioData";

function toStr(val: unknown): string {
  return val != null ? String(val) : "";
}

function toNum(val: unknown): number {
  const n = Number(val);
  return isNaN(n) ? 0 : n;
}

function formatDate(val: unknown): string {
  if (!val) return "";
  if (val instanceof Date) return val.toISOString().split("T")[0];
  if (typeof val === "number") {
    const d = XLSX.SSF.parse_date_code(val);
    return `${d.y}-${String(d.m).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`;
  }
  return String(val);
}

export async function parseCompanyExcel(file: File): Promise<Company> {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { cellDates: true });

  // --- Overview (key-value) ---
  const overviewWs = wb.Sheets["Overview"];
  if (!overviewWs) throw new Error('Sheet "Overview" niet gevonden. Download de template en vul deze in.');
  const overviewRows = XLSX.utils.sheet_to_json<[string, unknown]>(overviewWs, { header: 1 }) as Array<[string, unknown]>;
  const ov: Record<string, unknown> = {};
  for (const [key, val] of overviewRows.slice(1)) {
    if (key) ov[key] = val;
  }

  // --- Financials ---
  const financials: FinancialMonth[] = [];
  const finWs = wb.Sheets["Financials"];
  if (finWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(finWs);
    for (const r of rows) {
      financials.push({
        month: toStr(r["Month"]),
        revenue: toNum(r["Revenue"]),
        cogs: toNum(r["COGS"]),
        grossProfit: toNum(r["Gross Profit"]),
        opex: toNum(r["OpEx"]),
        ebitda: toNum(r["EBITDA"]),
        cash: toNum(r["Cash"]),
      });
    }
  }

  // --- Team ---
  const team: TeamMember[] = [];
  const teamWs = wb.Sheets["Team"];
  if (teamWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(teamWs);
    for (const r of rows) {
      team.push({
        department: toStr(r["Department"]),
        headcount: toNum(r["Headcount"]),
        openRoles: toNum(r["Open Roles"]),
      });
    }
  }

  // --- Risks ---
  const risks: Risk[] = [];
  const risksWs = wb.Sheets["Risks"];
  if (risksWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(risksWs);
    for (const r of rows) {
      risks.push({
        description: toStr(r["Description"]),
        severity: toStr(r["Severity"]) as Severity,
      });
    }
  }

  // --- Milestones ---
  const milestones: Milestone[] = [];
  const milestonesWs = wb.Sheets["Milestones"];
  if (milestonesWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(milestonesWs);
    for (const r of rows) {
      milestones.push({
        title: toStr(r["Title"]),
        targetDate: formatDate(r["Target Date"]),
        status: toStr(r["Status"]) as MilestoneStatus,
      });
    }
  }

  // --- Actions ---
  const actions: ActionItem[] = [];
  const actionsWs = wb.Sheets["Actions"];
  if (actionsWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(actionsWs);
    for (const r of rows) {
      actions.push({
        action: toStr(r["Action"]),
        owner: toStr(r["Owner"]),
        dueDate: formatDate(r["Due Date"]),
      });
    }
  }

  // --- Opportunities ---
  const opportunities: Opportunity[] = [];
  const oppsWs = wb.Sheets["Opportunities"];
  if (oppsWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(oppsWs);
    for (const r of rows) {
      opportunities.push({ description: toStr(r["Description"]) });
    }
  }

  // --- Plan ---
  const planComparison: PlanComparison[] = [];
  const planWs = wb.Sheets["Plan"];
  if (planWs) {
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(planWs);
    for (const r of rows) {
      planComparison.push({
        metric: toStr(r["Metric"]),
        actual: toNum(r["Actual"]),
        plan: toNum(r["Plan"]),
        variance: toNum(r["Variance"]),
      });
    }
  }

  const name = toStr(ov["Name"]) || "New Company";
  const id = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return {
    id,
    name,
    sector: toStr(ov["Sector"]),
    stage: (toStr(ov["Stage"]) as FundingStage) || "Seed",
    ecosystem: (toStr(ov["Ecosystem"]) as Ecosystem) || "NDS",
    invested: toNum(ov["Invested"]),
    mrr: toNum(ov["MRR"]),
    arr: toNum(ov["ARR"]),
    grossProfit: toNum(ov["Gross Profit"]),
    grossMargin: toNum(ov["Gross Margin"]),
    ebitda: toNum(ov["EBITDA"]),
    cash: toNum(ov["Cash"]),
    burnRate: toNum(ov["Burn Rate"]),
    runway: toNum(ov["Runway"]),
    ragStatus: (toStr(ov["RAG Status"]) as RAGStatus) || "Green",
    lastUpdate: new Date().toISOString().split("T")[0],
    strategy: toStr(ov["Strategy"]),
    planCommentary: toStr(ov["Plan Commentary"]),
    otherNotes: toStr(ov["Other Notes"]),
    conclusion: toStr(ov["Conclusion"]),
    conclusionRAG: (toStr(ov["Conclusion RAG"]) as RAGStatus) || "Green",
    keyHires: toStr(ov["Key Hires"]).split(",").map(s => s.trim()).filter(Boolean),
    initiatives: toStr(ov["Initiatives"]).split(",").map(s => s.trim()).filter(Boolean),
    financials,
    team,
    risks,
    milestones,
    actions,
    opportunities,
    planComparison,
  };
}

export function downloadTemplate() {
  const wb = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Field", "Value"],
    ["Name", "Mijn Bedrijf"],
    ["Sector", "AI / SaaS"],
    ["Stage", "Seed"],
    ["Ecosystem", "NDS"],
    ["Invested", 1000000],
    ["MRR", 50000],
    ["ARR", 600000],
    ["Gross Profit", 35000],
    ["Gross Margin", 70],
    ["EBITDA", -30000],
    ["Cash", 1500000],
    ["Burn Rate", 80000],
    ["Runway", 18],
    ["RAG Status", "Green"],
    ["Strategy", "Beschrijf de strategische focus hier."],
    ["Plan Commentary", "Toelichting op plan vs. actueel."],
    ["Other Notes", "Overige opmerkingen."],
    ["Conclusion", "Algemene beoordeling."],
    ["Conclusion RAG", "Green"],
    ["Key Hires", "VP Sales joined Jan 2026, CTO joined Feb 2026"],
    ["Initiatives", "Launch product v2, Expand to EU, Hire sales team"],
  ]), "Overview");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Month", "Revenue", "COGS", "Gross Profit", "OpEx", "EBITDA", "Cash"],
    ["Jan 26", 50000, 15000, 35000, 65000, -30000, 1500000],
    ["Feb 26", 55000, 16500, 38500, 66000, -27500, 1420000],
  ]), "Financials");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Department", "Headcount", "Open Roles"],
    ["Engineering", 5, 1],
    ["Sales", 2, 1],
    ["Operations", 1, 0],
  ]), "Team");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Description", "Severity"],
    ["Voorbeeld risico omschrijving", "High"],
  ]), "Risks");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Title", "Target Date", "Status"],
    ["Launch v2", "2026-06-30", "On track"],
  ]), "Milestones");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Action", "Owner", "Due Date"],
    ["Complete hiring", "CEO", "2026-05-15"],
  ]), "Actions");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Description"],
    ["Voorbeeld kans omschrijving"],
  ]), "Opportunities");

  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Metric", "Actual", "Plan", "Variance"],
    ["Revenue", 50000, 60000, -16.7],
    ["Gross Profit", 35000, 42000, -16.7],
    ["EBITDA", -30000, -25000, -20],
    ["Cash", 1500000, 1600000, -6.25],
  ]), "Plan");

  XLSX.writeFile(wb, "portfolio_template.xlsx");
}
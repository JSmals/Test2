export type RAGStatus = "Green" | "Amber" | "Red";
export type FundingStage = "Seed" | "Series A" | "Series B";
export type Ecosystem = "LSH" | "Earth" | "NDS";
export type Severity = "High" | "Medium" | "Low";
export type MilestoneStatus = "On track" | "At risk" | "Delayed";
export type RiskType = "Financial" | "Team" | "Market" | "Product" | "Legal";
export type RiskStatus = "Open" | "Resolved";

export interface RiskFlag {
  id: string;
  companyId: string;
  type: RiskType;
  severity: Severity;
  description: string;
  dateCreated: string;
  status: RiskStatus;
}

export interface FinancialMonth {
  month: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  opex: number;
  ebitda: number;
  cash: number;
}

export interface TeamMember {
  department: string;
  headcount: number;
  openRoles: number;
}

export interface Risk {
  description: string;
  severity: Severity;
}

export interface Opportunity {
  description: string;
}

export interface Milestone {
  title: string;
  targetDate: string;
  status: MilestoneStatus;
}

export interface ActionItem {
  action: string;
  owner: string;
  dueDate: string;
}

export interface PlanComparison {
  metric: string;
  actual: number;
  plan: number;
  variance: number;
}

export interface Company {
  id: string;
  name: string;
  sector: string;
  stage: FundingStage;
  ecosystem: Ecosystem;
  invested: number;
  mrr: number;
  arr: number;
  grossProfit: number;
  grossMargin: number;
  ebitda: number;
  cash: number;
  burnRate: number;
  runway: number;
  ragStatus: RAGStatus;
  lastUpdate: string;
  financials: FinancialMonth[];
  team: TeamMember[];
  keyHires: string[];
  strategy: string;
  initiatives: string[];
  risks: Risk[];
  opportunities: Opportunity[];
  milestones: Milestone[];
  actions: ActionItem[];
  planComparison: PlanComparison[];
  planCommentary: string;
  otherNotes: string;
  conclusion: string;
  conclusionRAG: RAGStatus;
}

export const companies: Company[] = [
  {
    id: "verdant-ai",
    name: "Verdant AI",
    sector: "AI / SaaS",
    stage: "Series A",
    ecosystem: "NDS",
    invested: 3000000,
    mrr: 185000,
    arr: 2220000,
    grossProfit: 148000,
    grossMargin: 80,
    ebitda: -42000,
    cash: 4200000,
    burnRate: 230000,
    runway: 18,
    ragStatus: "Green",
    lastUpdate: "2026-04-01",
    financials: [
      { month: "Nov 25", revenue: 145000, cogs: 29000, grossProfit: 116000, opex: 170000, ebitda: -54000, cash: 5100000 },
      { month: "Dec 25", revenue: 152000, cogs: 30000, grossProfit: 122000, opex: 172000, ebitda: -50000, cash: 4900000 },
      { month: "Jan 26", revenue: 160000, cogs: 32000, grossProfit: 128000, opex: 175000, ebitda: -47000, cash: 4700000 },
      { month: "Feb 26", revenue: 170000, cogs: 34000, grossProfit: 136000, opex: 178000, ebitda: -42000, cash: 4500000 },
      { month: "Mar 26", revenue: 180000, cogs: 36000, grossProfit: 144000, opex: 180000, ebitda: -36000, cash: 4350000 },
      { month: "Apr 26", revenue: 185000, cogs: 37000, grossProfit: 148000, opex: 190000, ebitda: -42000, cash: 4200000 },
    ],
    team: [
      { department: "Engineering", headcount: 12, openRoles: 2 },
      { department: "Sales", headcount: 5, openRoles: 1 },
      { department: "Marketing", headcount: 3, openRoles: 0 },
      { department: "Operations", headcount: 2, openRoles: 0 },
    ],
    keyHires: ["VP Engineering joined Feb 2026", "Senior ML Engineer starting May 2026"],
    strategy: "Expand enterprise AI analytics platform into mid-market segment while deepening product moat with proprietary models.",
    initiatives: ["Launch self-serve tier by Q3 2026", "SOC2 Type II certification", "Partnership with major cloud provider", "Expand to European market"],
    risks: [
      { description: "Key enterprise deal ($500K ARR) delayed due to procurement freeze", severity: "Medium" },
      { description: "Competition from well-funded incumbents increasing", severity: "Low" },
    ],
    opportunities: [
      { description: "Potential partnership with Fortune 500 retailer for AI demand forecasting" },
      { description: "Government contract opportunity in defence analytics" },
    ],
    milestones: [
      { title: "SOC2 Type II certification", targetDate: "2026-06-30", status: "On track" },
      { title: "Launch self-serve product", targetDate: "2026-09-30", status: "On track" },
      { title: "Reach $250K MRR", targetDate: "2026-12-31", status: "On track" },
    ],
    actions: [
      { action: "Finalize cloud partnership terms", owner: "CEO", dueDate: "2026-04-30" },
      { action: "Complete hiring for 2 senior engineers", owner: "VP Eng", dueDate: "2026-05-15" },
    ],
    planComparison: [
      { metric: "Revenue", actual: 185000, plan: 200000, variance: -7.5 },
      { metric: "Gross Profit", actual: 148000, plan: 160000, variance: -7.5 },
      { metric: "EBITDA", actual: -42000, plan: -30000, variance: -40 },
      { metric: "Cash", actual: 4200000, plan: 4500000, variance: -6.7 },
    ],
    planCommentary: "Revenue slightly behind plan due to delayed enterprise deal. Burn rate higher than expected from early hiring for self-serve launch.",
    otherNotes: "Board meeting scheduled for May 15. Considering bridge round if Series B timeline extends beyond Q1 2027.",
    conclusion: "Strong product-market fit with growing pipeline. Slight delay on revenue targets but trajectory remains positive. Team execution is solid.",
    conclusionRAG: "Green",
  },
  {
    id: "leafy-health",
    name: "Leafy Health",
    sector: "HealthTech",
    stage: "Seed",
    ecosystem: "LSH",
    invested: 500000,
    mrr: 22000,
    arr: 264000,
    grossProfit: 15400,
    grossMargin: 70,
    ebitda: -58000,
    cash: 480000,
    burnRate: 80000,
    runway: 6,
    ragStatus: "Amber",
    lastUpdate: "2026-03-28",
    financials: [
      { month: "Nov 25", revenue: 12000, cogs: 4200, grossProfit: 7800, opex: 65000, ebitda: -57200, cash: 880000 },
      { month: "Dec 25", revenue: 14000, cogs: 4900, grossProfit: 9100, opex: 67000, ebitda: -57900, cash: 800000 },
      { month: "Jan 26", revenue: 16000, cogs: 5600, grossProfit: 10400, opex: 70000, ebitda: -59600, cash: 720000 },
      { month: "Feb 26", revenue: 18000, cogs: 6300, grossProfit: 11700, opex: 72000, ebitda: -60300, cash: 640000 },
      { month: "Mar 26", revenue: 20000, cogs: 7000, grossProfit: 13000, opex: 73000, ebitda: -60000, cash: 560000 },
      { month: "Apr 26", revenue: 22000, cogs: 6600, grossProfit: 15400, opex: 73400, ebitda: -58000, cash: 480000 },
    ],
    team: [
      { department: "Engineering", headcount: 4, openRoles: 1 },
      { department: "Clinical", headcount: 2, openRoles: 0 },
      { department: "Sales", headcount: 1, openRoles: 1 },
      { department: "Operations", headcount: 1, openRoles: 0 },
    ],
    keyHires: ["Looking for Head of Sales"],
    strategy: "Build digital health platform for chronic disease management with B2B2C model targeting insurers.",
    initiatives: ["Pilot with 2 insurance partners", "FDA pre-submission for digital therapeutic claim", "Develop patient engagement module"],
    risks: [
      { description: "Runway critically low — need to close bridge or Seed extension within 2 months", severity: "High" },
      { description: "Regulatory timeline uncertain for FDA pathway", severity: "Medium" },
      { description: "Key clinical advisor considering departure", severity: "Medium" },
    ],
    opportunities: [
      { description: "Insurance partner expressing interest in exclusive licensing deal" },
      { description: "NHS digital health accelerator application submitted" },
    ],
    milestones: [
      { title: "Close Seed extension round", targetDate: "2026-05-31", status: "At risk" },
      { title: "Launch pilot with first insurer", targetDate: "2026-06-30", status: "At risk" },
      { title: "Reach 500 active patients", targetDate: "2026-08-31", status: "On track" },
    ],
    actions: [
      { action: "Send updated deck to 5 target investors", owner: "CEO", dueDate: "2026-04-10" },
      { action: "Finalize insurer pilot agreement", owner: "COO", dueDate: "2026-04-30" },
      { action: "Hire Head of Sales", owner: "CEO", dueDate: "2026-05-15" },
    ],
    planComparison: [
      { metric: "Revenue", actual: 22000, plan: 30000, variance: -26.7 },
      { metric: "Gross Profit", actual: 15400, plan: 21000, variance: -26.7 },
      { metric: "EBITDA", actual: -58000, plan: -45000, variance: -28.9 },
      { metric: "Cash", actual: 480000, plan: 650000, variance: -26.2 },
    ],
    planCommentary: "Revenue below plan due to slower-than-expected insurer onboarding. Cash position critical — fundraising is top priority.",
    otherNotes: "Exploring strategic options including potential acqui-hire offers. Board has authorized CEO to pursue bridge financing.",
    conclusion: "Product shows promise but company is in a critical cash position. Must close funding within 8 weeks or explore alternatives.",
    conclusionRAG: "Amber",
  },
  {
    id: "terravolt",
    name: "TerraVolt Energy",
    sector: "CleanTech",
    stage: "Series B",
    ecosystem: "Earth",
    invested: 8000000,
    mrr: 520000,
    arr: 6240000,
    grossProfit: 312000,
    grossMargin: 60,
    ebitda: 45000,
    cash: 12500000,
    burnRate: 0,
    runway: 99,
    ragStatus: "Green",
    lastUpdate: "2026-04-05",
    financials: [
      { month: "Nov 25", revenue: 420000, cogs: 176000, grossProfit: 244000, opex: 210000, ebitda: 34000, cash: 11800000 },
      { month: "Dec 25", revenue: 440000, cogs: 180000, grossProfit: 260000, opex: 215000, ebitda: 45000, cash: 11900000 },
      { month: "Jan 26", revenue: 460000, cogs: 184000, grossProfit: 276000, opex: 220000, ebitda: 56000, cash: 12000000 },
      { month: "Feb 26", revenue: 480000, cogs: 192000, grossProfit: 288000, opex: 240000, ebitda: 48000, cash: 12100000 },
      { month: "Mar 26", revenue: 500000, cogs: 200000, grossProfit: 300000, opex: 250000, ebitda: 50000, cash: 12300000 },
      { month: "Apr 26", revenue: 520000, cogs: 208000, grossProfit: 312000, opex: 267000, ebitda: 45000, cash: 12500000 },
    ],
    team: [
      { department: "Engineering", headcount: 25, openRoles: 3 },
      { department: "Sales", headcount: 10, openRoles: 2 },
      { department: "Operations", headcount: 8, openRoles: 1 },
      { department: "Marketing", headcount: 4, openRoles: 0 },
      { department: "Finance", headcount: 3, openRoles: 0 },
    ],
    keyHires: ["CFO joined Jan 2026", "VP Sales joined Mar 2026"],
    strategy: "Scale EV charging infrastructure across Tier 1 European cities while building recurring SaaS revenue from fleet management.",
    initiatives: ["Expand to 3 new countries by end of 2026", "Launch fleet analytics SaaS product", "Secure government subsidies in target markets", "Build strategic partnerships with OEMs"],
    risks: [
      { description: "Supply chain delays for charging hardware components", severity: "Medium" },
      { description: "Regulatory changes in EU could affect subsidy eligibility", severity: "Low" },
    ],
    opportunities: [
      { description: "Major logistics company RFP for 200-site charging network" },
      { description: "Government green infrastructure fund — €5M grant application" },
      { description: "White-label partnership with automotive OEM" },
    ],
    milestones: [
      { title: "Launch in 3rd European market", targetDate: "2026-06-30", status: "On track" },
      { title: "Reach EBITDA-positive on trailing 3-month basis", targetDate: "2026-03-31", status: "On track" },
      { title: "Fleet SaaS product GA release", targetDate: "2026-09-30", status: "On track" },
    ],
    actions: [
      { action: "Submit government grant application", owner: "CFO", dueDate: "2026-04-20" },
      { action: "Finalize OEM partnership terms", owner: "CEO", dueDate: "2026-05-31" },
    ],
    planComparison: [
      { metric: "Revenue", actual: 520000, plan: 500000, variance: 4.0 },
      { metric: "Gross Profit", actual: 312000, plan: 300000, variance: 4.0 },
      { metric: "EBITDA", actual: 45000, plan: 35000, variance: 28.6 },
      { metric: "Cash", actual: 12500000, plan: 12000000, variance: 4.2 },
    ],
    planCommentary: "Ahead of plan across all metrics. Strong execution on sales pipeline and cost management.",
    otherNotes: "Exploring Series C timing for H2 2026. Multiple inbound interest from growth-stage funds.",
    conclusion: "Exceptional execution. EBITDA positive, strong growth, and clear path to scale. Best performer in the portfolio.",
    conclusionRAG: "Green",
  },
  {
    id: "nimbus-data",
    name: "Nimbus Data",
    sector: "Data Infrastructure",
    stage: "Seed",
    ecosystem: "NDS",
    invested: 750000,
    mrr: 8000,
    arr: 96000,
    grossProfit: 4800,
    grossMargin: 60,
    ebitda: -92000,
    cash: 210000,
    burnRate: 100000,
    runway: 2,
    ragStatus: "Red",
    lastUpdate: "2026-04-03",
    financials: [
      { month: "Nov 25", revenue: 5000, cogs: 2000, grossProfit: 3000, opex: 90000, ebitda: -87000, cash: 700000 },
      { month: "Dec 25", revenue: 5500, cogs: 2200, grossProfit: 3300, opex: 92000, ebitda: -88700, cash: 610000 },
      { month: "Jan 26", revenue: 6000, cogs: 2400, grossProfit: 3600, opex: 95000, ebitda: -91400, cash: 510000 },
      { month: "Feb 26", revenue: 6500, cogs: 2600, grossProfit: 3900, opex: 95000, ebitda: -91100, cash: 410000 },
      { month: "Mar 26", revenue: 7000, cogs: 2800, grossProfit: 4200, opex: 96000, ebitda: -91800, cash: 310000 },
      { month: "Apr 26", revenue: 8000, cogs: 3200, grossProfit: 4800, opex: 96800, ebitda: -92000, cash: 210000 },
    ],
    team: [
      { department: "Engineering", headcount: 5, openRoles: 0 },
      { department: "Sales", headcount: 1, openRoles: 0 },
      { department: "Operations", headcount: 1, openRoles: 0 },
    ],
    keyHires: ["No recent hires — hiring frozen due to cash constraints"],
    strategy: "Build real-time data pipeline platform for SMBs. Pivot from initial enterprise focus to PLG model.",
    initiatives: ["Launch free tier to drive adoption", "Reduce infrastructure costs by 30%", "Explore acqui-hire conversations"],
    risks: [
      { description: "Company will run out of cash within 2 months without immediate funding", severity: "High" },
      { description: "CTO considering departure — retention risk", severity: "High" },
      { description: "Product-market fit not yet validated at current price point", severity: "High" },
    ],
    opportunities: [
      { description: "Acqui-hire interest from 2 mid-stage startups" },
    ],
    milestones: [
      { title: "Secure emergency bridge funding", targetDate: "2026-04-30", status: "Delayed" },
      { title: "Launch free tier", targetDate: "2026-05-31", status: "Delayed" },
      { title: "Reach 50 paying customers", targetDate: "2026-06-30", status: "Delayed" },
    ],
    actions: [
      { action: "Board call to discuss wind-down vs bridge options", owner: "Board", dueDate: "2026-04-12" },
      { action: "Explore acqui-hire term sheets", owner: "CEO", dueDate: "2026-04-20" },
      { action: "Reduce burn to $70K/month immediately", owner: "CEO/CTO", dueDate: "2026-04-15" },
    ],
    planComparison: [
      { metric: "Revenue", actual: 8000, plan: 25000, variance: -68.0 },
      { metric: "Gross Profit", actual: 4800, plan: 17500, variance: -72.6 },
      { metric: "EBITDA", actual: -92000, plan: -50000, variance: -84.0 },
      { metric: "Cash", actual: 210000, plan: 500000, variance: -58.0 },
    ],
    planCommentary: "Significantly behind plan on all metrics. Product-market fit issues and slower adoption than projected. Urgent intervention required.",
    otherNotes: "Legal counsel reviewing wind-down procedures as contingency. Two potential acquirers have signed NDAs.",
    conclusion: "Critical situation. Without immediate bridge funding or acquisition, company faces wind-down within 8 weeks. Board must decide path forward immediately.",
    conclusionRAG: "Red",
  },
];

export const riskFlags: RiskFlag[] = [
  // Verdant AI
  { id: "r1", companyId: "verdant-ai", type: "Financial", severity: "Medium", description: "Key enterprise deal ($500K ARR) delayed due to procurement freeze", dateCreated: "2026-03-15", status: "Open" },
  { id: "r2", companyId: "verdant-ai", type: "Market", severity: "Low", description: "Competition from well-funded incumbents increasing", dateCreated: "2026-02-20", status: "Open" },
  // Leafy Health
  { id: "r3", companyId: "leafy-health", type: "Financial", severity: "High", description: "Runway critically low — need to close bridge or Seed extension within 2 months", dateCreated: "2026-03-01", status: "Open" },
  { id: "r4", companyId: "leafy-health", type: "Legal", severity: "Medium", description: "Regulatory timeline uncertain for FDA pathway", dateCreated: "2026-02-10", status: "Open" },
  { id: "r5", companyId: "leafy-health", type: "Team", severity: "Medium", description: "Key clinical advisor considering departure", dateCreated: "2026-03-20", status: "Open" },
  // TerraVolt
  { id: "r6", companyId: "terravolt", type: "Market", severity: "Medium", description: "Supply chain delays for charging hardware components", dateCreated: "2026-03-10", status: "Open" },
  { id: "r7", companyId: "terravolt", type: "Legal", severity: "Low", description: "Regulatory changes in EU could affect subsidy eligibility", dateCreated: "2026-02-28", status: "Open" },
  // Nimbus Data
  { id: "r8", companyId: "nimbus-data", type: "Financial", severity: "High", description: "Company will run out of cash within 2 months without immediate funding", dateCreated: "2026-03-25", status: "Open" },
  { id: "r9", companyId: "nimbus-data", type: "Team", severity: "High", description: "CTO considering departure — retention risk", dateCreated: "2026-03-28", status: "Open" },
  { id: "r10", companyId: "nimbus-data", type: "Product", severity: "High", description: "Product-market fit not yet validated at current price point", dateCreated: "2026-03-01", status: "Open" },
];

export function getCompanyRisks(companyId: string): RiskFlag[] {
  return riskFlags.filter(r => r.companyId === companyId && r.status === "Open");
}

export function getHighestRiskSeverity(companyId: string): "none" | Severity {
  const openRisks = getCompanyRisks(companyId);
  if (openRisks.length === 0) return "none";
  if (openRisks.some(r => r.severity === "High")) return "High";
  if (openRisks.some(r => r.severity === "Medium")) return "Medium";
  return "Low";
}

// Portfolio-level configuration
export const portfolioConfig = {
  totalFundSize: 25000000, // €25M total fund size — pas dit aan naar je werkelijke fondsmaat
};

// Ecosystem labels for display
export const ecosystemLabels: Record<Ecosystem, string> = {
  LSH: "Life Sciences & Health",
  Earth: "Earth",
  NDS: "New Digital Solutions",
};

// Ecosystem colors for charts
export const ecosystemColors: Record<Ecosystem, string> = {
  LSH: "#6366F1",
  Earth: "#22C55E",
  NDS: "#F59E0B",
};
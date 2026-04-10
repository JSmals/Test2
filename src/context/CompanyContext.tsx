import { createContext, useContext, useState } from "react";
import {
  companies as staticCompanies,
  riskFlags as staticRiskFlags,
  Company,
  RiskFlag,
  RiskType,
} from "@/data/portfolioData";

const STORAGE_KEY = "portfolio_dynamic_companies";

function deriveRiskFlags(company: Company): RiskFlag[] {
  return company.risks.map((r, i) => ({
    id: `${company.id}-r${i}`,
    companyId: company.id,
    type: "Financial" as RiskType,
    severity: r.severity,
    description: r.description,
    dateCreated: company.lastUpdate,
    status: "Open" as const,
  }));
}

function loadFromStorage(): Company[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

interface CompanyContextType {
  companies: Company[];
  riskFlags: RiskFlag[];
  addCompany: (company: Company) => void;
}

const CompanyContext = createContext<CompanyContextType | null>(null);

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [dynamicCompanies, setDynamicCompanies] = useState<Company[]>(loadFromStorage);

  const allCompanies = [...staticCompanies, ...dynamicCompanies];
  const allRiskFlags = [
    ...staticRiskFlags,
    ...dynamicCompanies.flatMap(deriveRiskFlags),
  ];

  function addCompany(company: Company) {
    const updated = [...dynamicCompanies, company];
    setDynamicCompanies(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  return (
    <CompanyContext.Provider value={{ companies: allCompanies, riskFlags: allRiskFlags, addCompany }}>
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompanies() {
  const ctx = useContext(CompanyContext);
  if (!ctx) throw new Error("useCompanies must be used within CompanyProvider");
  return ctx;
}

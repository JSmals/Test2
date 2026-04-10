import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Upload, CheckCircle2, AlertCircle, Building2 } from "lucide-react";
import { parseCompanyExcel, downloadTemplate } from "@/lib/excelParser";
import { useCompanies } from "@/context/CompanyContext";
import { Company } from "@/data/portfolioData";
import { RAGBadge } from "@/components/RAGBadge";
import { StageBadge } from "@/components/StageBadge";
import { formatCurrency } from "@/lib/format";

const AddCompany = () => {
  const { addCompany } = useCompanies();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [parsed, setParsed] = useState<Company | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleFile(file: File) {
    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".xls")) {
      setError("Alleen .xlsx of .xls bestanden zijn toegestaan.");
      return;
    }
    setLoading(true);
    setError(null);
    setParsed(null);
    try {
      const company = await parseCompanyExcel(file);
      setParsed(company);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Fout bij het lezen van het bestand.");
    } finally {
      setLoading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleConfirm() {
    if (!parsed) return;
    addCompany(parsed);
    navigate(`/company/${parsed.id}`);
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-heading mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Building2 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-heading">Bedrijf toevoegen</h1>
          <p className="text-sm text-muted-foreground">Upload een Excel bestand om een nieuw portfoliobedrijf toe te voegen</p>
        </div>
      </div>

      {/* Stap 1 */}
      <div className="rounded-lg border border-border p-5 mb-4">
        <p className="text-sm font-semibold text-heading mb-1">Stap 1 — Download de template</p>
        <p className="text-xs text-muted-foreground mb-3">
          Vul de template in met de gegevens van het bedrijf. Elke sheet heeft een eigen sectie (Overview, Financials, Team, Risks, etc.).
        </p>
        <button
          onClick={downloadTemplate}
          className="inline-flex items-center gap-2 rounded-md bg-secondary border border-border px-4 py-2 text-sm font-medium text-heading hover:bg-secondary/70 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download template (.xlsx)
        </button>
      </div>

      {/* Stap 2 */}
      <div className="rounded-lg border border-border p-5 mb-4">
        <p className="text-sm font-semibold text-heading mb-1">Stap 2 — Upload ingevulde Excel</p>
        <p className="text-xs text-muted-foreground mb-3">Sleep het bestand hiernaartoe of klik om te bladeren.</p>

        <div
          className={`rounded-lg border-2 border-dashed transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 py-10 ${
            dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-secondary/50"
          }`}
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <Upload className={`h-8 w-8 ${dragging ? "text-primary" : "text-muted-foreground"}`} />
          <p className="text-sm text-muted-foreground">Sleep .xlsx bestand of <span className="text-primary font-medium">klik hier</span></p>
          <input ref={inputRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={handleInputChange} />
        </div>

        {loading && (
          <p className="mt-3 text-sm text-muted-foreground animate-pulse">Bestand verwerken...</p>
        )}

        {error && (
          <div className="mt-3 flex items-start gap-2 rounded-md bg-rag-red/10 border border-rag-red/20 p-3">
            <AlertCircle className="h-4 w-4 text-rag-red mt-0.5 shrink-0" />
            <p className="text-sm text-rag-red">{error}</p>
          </div>
        )}
      </div>

      {/* Preview */}
      {parsed && (
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-heading">Bestand succesvol gelezen — preview</p>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-heading">{parsed.name}</span>
                <StageBadge stage={parsed.stage} />
                <RAGBadge status={parsed.ragStatus} />
              </div>
              <p className="text-xs text-muted-foreground">{parsed.sector}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs mb-4">
            <PreviewStat label="MRR" value={formatCurrency(parsed.mrr, true)} />
            <PreviewStat label="ARR" value={formatCurrency(parsed.arr, true)} />
            <PreviewStat label="Gross Margin" value={`${parsed.grossMargin}%`} />
            <PreviewStat label="EBITDA" value={formatCurrency(parsed.ebitda, true)} />
            <PreviewStat label="Cash" value={formatCurrency(parsed.cash, true)} />
            <PreviewStat label="Runway" value={parsed.runway >= 99 ? "∞" : `${parsed.runway} mo`} />
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs mb-5 text-muted-foreground">
            <span>{parsed.financials.length} financiële periodes</span>
            <span>{parsed.team.reduce((s, t) => s + t.headcount, 0)} teamleden</span>
            <span>{parsed.risks.length} risks</span>
            <span>{parsed.milestones.length} milestones</span>
            <span>{parsed.actions.length} acties</span>
            <span>{parsed.opportunities.length} kansen</span>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full rounded-md bg-primary text-primary-foreground px-4 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Toevoegen aan portfolio
          </button>
        </div>
      )}
    </div>
  );
};

function PreviewStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-border bg-card p-2">
      <p className="text-muted-foreground mb-0.5">{label}</p>
      <p className="font-semibold text-heading">{value}</p>
    </div>
  );
}

export default AddCompany;

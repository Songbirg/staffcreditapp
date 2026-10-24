import { formatZAR } from "@/lib/loan";
import logoAsset from "@/assets/staff-credit-logo.png.asset.json";

export type InvoiceLoan = {
  id: string;
  principal: number;
  interest: number;
  service_fee: number;
  initiation_fee: number;
  total_repayment: number;
  term_days: number;
  status: string;
  created_at: string;
  repayment_date: string | null;
};

export type InvoiceClient = {
  full_name?: string | null;
  surname?: string | null;
  email?: string | null;
  phone?: string | null;
};

const fmtDate = (d: string | null | undefined) =>
  d ? new Date(d).toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" }) : "—";

export function invoiceNumber(loanId: string) {
  return `INV-${loanId.slice(0, 8).toUpperCase()}`;
}

export function LoanInvoice({ loan, client }: { loan: InvoiceLoan; client?: InvoiceClient | null }) {
  const lines = [
    { label: "Loan principal", value: loan.principal },
    { label: "Initiation fee", value: loan.initiation_fee },
    { label: "Service fee", value: loan.service_fee },
    { label: "Interest (25%)", value: loan.interest },
  ].filter((l) => l.label === "Loan principal" || Number(l.value) > 0);

  return (
    <div className="bg-card text-card-foreground rounded-2xl border border-border overflow-hidden">
      {/* Header */}
      <div className="gradient-brand text-white p-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Staff Credit" className="h-10 w-auto rounded bg-white/95 p-1" />
          <div>
            <div className="font-display text-lg font-bold leading-tight">Staff Credit</div>
            <div className="text-xs text-white/70">Tax Invoice</div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-display font-bold">{invoiceNumber(loan.id)}</div>
          <div className="text-xs text-white/70 mt-0.5">Issued {fmtDate(loan.created_at)}</div>
        </div>
      </div>

      {/* Bill to + meta */}
      <div className="p-6 grid sm:grid-cols-2 gap-4 border-b border-border">
        <div>
          <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Billed to</div>
          <div className="font-semibold">{`${client?.full_name ?? ""} ${client?.surname ?? ""}`.trim() || "Client"}</div>
          {client?.email && <div className="text-sm text-muted-foreground">{client.email}</div>}
          {client?.phone && <div className="text-sm text-muted-foreground">{client.phone}</div>}
        </div>
        <div className="sm:text-right">
          <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Details</div>
          <div className="text-sm">Term: <span className="font-medium">{loan.term_days} days</span></div>
          <div className="text-sm">Repayment due: <span className="font-medium">{fmtDate(loan.repayment_date)}</span></div>
          <div className="text-sm capitalize">Status: <span className="font-medium">{loan.status}</span></div>
        </div>
      </div>

      {/* Line items */}
      <div className="p-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-muted-foreground border-b border-border">
              <th className="text-left font-medium pb-2">Description</th>
              <th className="text-right font-medium pb-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.label} className="border-b border-border/60">
                <td className="py-2">{l.label}</td>
                <td className="py-2 text-right">{formatZAR(Number(l.value))}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="pt-3 font-display font-bold">Total repayment</td>
              <td className="pt-3 text-right font-display font-bold text-emerald">{formatZAR(Number(loan.total_repayment))}</td>
            </tr>
          </tfoot>
        </table>
        <p className="text-xs text-muted-foreground mt-4">
          This invoice is automatically generated for your loan application. The total repayment amount is due on your repayment date via DebiCheck.
        </p>
      </div>
    </div>
  );
}

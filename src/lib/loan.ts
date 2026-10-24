// Loan calculation logic for Staff Credit payday loans
// Business rules:
// - Min R100, Max R1000 per loan
// - 25% flat interest (only fee charged)
// - Term: same-month repayment (last day of current month)

export const LOAN_MIN = 100;
export const LOAN_MAX = 1000;
export const MONTHLY_CAP = 1000;
export const INTEREST_RATE = 0.25;
export const SERVICE_FEE = 0;

export function calcInitiationFee(_principal: number): number {
  return 0;
}

export interface LoanBreakdown {
  principal: number;
  initiationFee: number;
  serviceFee: number;
  interest: number;
  total: number;
}

export function calculateLoan(principal: number): LoanBreakdown {
  const p = Math.max(LOAN_MIN, Math.min(LOAN_MAX, principal));
  const interest = Math.round(p * INTEREST_RATE * 100) / 100;
  const total = Math.round((p + interest) * 100) / 100;
  return {
    principal: p,
    initiationFee: 0,
    serviceFee: 0,
    interest,
    total,
  };
}

export function formatZAR(n: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(n);
}

// Returns the last day of the current month as YYYY-MM-DD
export function lastDayOfCurrentMonth(): string {
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const y = last.getFullYear();
  const m = String(last.getMonth() + 1).padStart(2, "0");
  const d = String(last.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function daysUntilEndOfMonth(): number {
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const diff = Math.ceil((last.getTime() - now.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

export function currentMonthName(): string {
  return new Date().toLocaleString("en-ZA", { month: "long", year: "numeric" });
}

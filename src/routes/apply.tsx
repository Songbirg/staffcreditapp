import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Upload, AlertTriangle, ShieldCheck, Calendar as CalendarIcon, FileText, User as UserIcon } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import {
  calculateLoan,
  formatZAR,
  LOAN_MIN,
  LOAN_MAX,
  lastDayOfCurrentMonth,
  daysUntilEndOfMonth,
  currentMonthName,
} from "@/lib/loan";
import { supabase } from "@/integrations/supabase/client";
import { LoanInvoice, type InvoiceLoan, type InvoiceClient } from "@/components/LoanInvoice";
import { ParallaxSection } from "@/components/ParallaxSection";
import bgOffice from "@/assets/bg-office.jpg";


const BANKS = ["Standard Bank", "FNB", "Absa", "Nedbank", "Capitec", "TymeBank", "Discovery Bank"];
const MARITAL = ["Single", "Married In Community of Property", "Married Out of Community of Property", "Divorced/Widowed"];
const EMPLOYMENT = ["Employed Full-Time", "Employed Part-Time", "Contract", "Self-Employed", "Unemployed"];

type Profile = {
  id: string; email: string | null; full_name: string | null; surname: string | null;
  bank_name: string | null; account_number: string | null; account_type: string | null;
  next_pay_date: string | null; profile_completed: boolean | null;
};

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply for a Payday Loan — Staff Credit" },
      { name: "description", content: "Apply for a R100 – R1 000 payday loan. 4 simple steps, instant calculator, same-day payout." },
      { property: "og:title", content: "Apply — Staff Credit" },
      { property: "og:description", content: "Complete your application in 4 steps." },
    ],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submittedLoan, setSubmittedLoan] = useState<InvoiceLoan | null>(null);
  const [invoiceClient, setInvoiceClient] = useState<InvoiceClient | null>(null);

  // Step 1
  const [amount, setAmount] = useState(500);
  const term = 30;
  const repaymentDate = useMemo(() => lastDayOfCurrentMonth(), []);
  const daysToRepay = useMemo(() => daysUntilEndOfMonth(), []);
  const monthLabel = useMemo(() => currentMonthName(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Step 2
  const [fullName, setFullName] = useState(""); const [surname, setSurname] = useState("");
  const [idNumber, setIdNumber] = useState(""); const [marital, setMarital] = useState("");
  const [spouseConsent, setSpouseConsent] = useState(false);
  const [street, setStreet] = useState(""); const [suburb, setSuburb] = useState("");
  const [city, setCity] = useState(""); const [postal, setPostal] = useState("");

  // Step 3
  const [employment, setEmployment] = useState("");
  const [employer, setEmployer] = useState (""); const [employerContact, setEmployerContact] = useState("");
  const [gross, setGross] = useState(""); const [net, setNet] = useState("");
  const [payDate, setPayDate] = useState(repaymentDate);

  // Step 4
  const [bank, setBank] = useState(""); const [accNum, setAccNum] = useState(""); const [accType, setAccType] = useState("");
  const [docId, setDocId] = useState<File | null>(null);
  const [docStmt, setDocStmt] = useState<File | null>(null);
  const [docSlip, setDocSlip] = useState<File | null>(null);
  const [debiCheck, setDebiCheck] = useState(false);

  // Returning-client quick-apply state
  const [confirmBank, setConfirmBank] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const breakdown = useMemo(() => calculateLoan(amount), [amount]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const u = data.session?.user;
        if (u) {
          setUser({ id: u.id, email: u.email ?? "" });
          setEmail(u.email ?? "");
          const { data: p } = await supabase.from("profiles").select("*").eq("id", u.id).maybeSingle();
          if (p) {
            setProfile(p as Profile);
            if (p.next_pay_date) setPayDate(p.next_pay_date);
          }
        }
      } catch (error) {
        console.error("Apply page session check failed:", error);
        // Fail gracefully - user can still fill out form
      } finally {
        setLoadingProfile(false);
      }
    })();
  }, []);

  const isReturning = !!(user && profile?.profile_completed);

  const idValid = /^\d{13}$/.test(idNumber);
  const step1Ok = amount >= LOAN_MIN && amount <= LOAN_MAX && (user || (email && password.length >= 6));
  const step2Ok = fullName && surname && idValid && marital && street && suburb && city && postal && (marital !== "Married In Community of Property" || spouseConsent);
  const employmentBlocked = employment === "Unemployed";
  const step3Ok = !!employment && !employmentBlocked && employer && employerContact && Number(gross) > 0 && Number(net) > 0 && payDate;
  const step4Ok = bank && accNum && accType && docId && docStmt && docSlip && debiCheck;

  const quickOk = amount >= LOAN_MIN && amount <= LOAN_MAX && payDate && docStmt && docSlip && confirmBank && acceptTerms;

  const proceed = async () => {
    if (step === 1 && !user) {
      let authUserId: string | null = null;
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/dashboard` },
        });
        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes("registered") || msg.includes("exists")) {
            const { data: si, error: siErr } = await supabase.auth.signInWithPassword({ email, password });
            if (siErr) throw new Error(siErr.message);
            if (!si.session || !si.user) throw new Error("Could not sign in existing user");
            authUserId = si.user.id;
            setUser({ id: si.user.id, email: si.user.email ?? "" });
          } else {
            throw new Error(error.message);
          }
        } else if (data.user && data.session) {
          authUserId = data.user.id;
          setUser({ id: data.user.id, email: data.user.email ?? "" });
        } else {
          // User exists but no session - sign in
          const { data: si, error: siErr } = await supabase.auth.signInWithPassword({ email, password });
          if (siErr) throw new Error(siErr.message);
          if (!si.session || !si.user) throw new Error("Could not start session");
          authUserId = si.user.id;
          setUser({ id: si.user.id, email: si.user.email ?? "" });
        }
        
        // Check if this signed-in user already has a completed profile
        if (authUserId) {
          const { data: p, error: profileErr } = await supabase.from("profiles").select("*").eq("id", authUserId).maybeSingle();
          if (profileErr) throw new Error(`Profile check failed: ${profileErr.message}`);
          if (p) {
            setProfile(p as Profile);
            if (p.next_pay_date) setPayDate(p.next_pay_date);
          }
        }
        toast.success("Account ready");
      } catch (e: unknown) {
        const errorMsg = e instanceof Error ? e.message : "Could not create account";
        console.error("Proceed error:", e);
        return toast.error(errorMsg);
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const upload = async (uid: string, loanId: string, file: File, type: string) => {
    const ext = file.name.split(".").pop() ?? "bin";
    const path = `${uid}/${loanId}/${type}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("loan-documents").upload(path, file);
    if (error) throw error;
    await supabase.from("documents").insert({ user_id: uid, loan_application_id: loanId, doc_type: type, storage_path: path, file_name: file.name });
  };

  const submit = async () => {
    if (!user) {
      toast.error("User not authenticated");
      return;
    }
    try {
      // Step 1: Save profile
      const { error: profileErr } = await supabase.from("profiles").upsert({
        id: user.id, email: user.email, full_name: fullName, surname, sa_id_number: idNumber,
        marital_status: marital, spouse_consent: spouseConsent, street, suburb, city, postal_code: postal,
        employment_status: employment, employer_name: employer, employer_contact: employerContact,
        gross_salary: Number(gross), net_salary: Number(net), next_pay_date: payDate,
        bank_name: bank, account_number: accNum, account_type: accType,
        profile_completed: true,
      });
      if (profileErr) throw new Error(`Profile save failed: ${profileErr.message}`);

      // Step 2: Create loan application
      const { data: loan, error: lErr } = await supabase.from("loan_applications").insert({
        user_id: user.id, principal: amount, term_days: term,
        initiation_fee: breakdown.initiationFee, service_fee: breakdown.serviceFee,
        interest: breakdown.interest, total_repayment: breakdown.total,
        repayment_date: payDate, status: "pending",
      }).select().single();
      
      if (lErr) {
        // Handle specific error messages
        const errorMsg = lErr.message;
        if (errorMsg.includes("Monthly borrowing cap") || errorMsg.includes("R1000 exceeded")) {
          throw new Error("You've reached your R1,000 monthly borrowing limit. Please try again next month.");
        } else if (errorMsg.includes("between R100 and R1000")) {
          throw new Error("Loan amount must be between R100 and R1,000.");
        } else {
          throw new Error(`Loan application failed: ${errorMsg}`);
        }
      }
      
      if (!loan) {
        throw new Error("No loan data returned after creation");
      }

      // Step 3: Upload documents
      const uploadPromises = [];
      if (docId) uploadPromises.push(upload(user.id, loan.id, docId, "id"));
      if (docStmt) uploadPromises.push(upload(user.id, loan.id, docStmt, "bank_statement"));
      if (docSlip) uploadPromises.push(upload(user.id, loan.id, docSlip, "payslip"));
      
      if (uploadPromises.length > 0) {
        const uploadResults = await Promise.allSettled(uploadPromises);
        const failedUploads = uploadResults.filter(r => r.status === "rejected");
        if (failedUploads.length > 0) {
          console.error("Document uploads failed:", failedUploads);
          throw new Error(`Document upload failed: ${failedUploads.length} file(s) could not be uploaded`);
        }
      }

      setSubmittedLoan(loan as InvoiceLoan);
      setInvoiceClient({ full_name: fullName, surname, email: user.email, phone: null });
      setSubmitted(true);
      toast.success("Application submitted successfully!");
      
      // Send email notification to admin
      const sendEmailNotification = async () => {
        try {
          const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
          const apiKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
          
          const response = await fetch(`${supabaseUrl}/functions/v1/send-loan-notification`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({ record: loan }),
          });
          
          if (!response.ok) {
            const error = await response.text();
            console.error('Email notification error:', error);
          } else {
            console.log('Email notification sent successfully');
          }
        } catch (err) {
          console.error('Failed to send email notification:', err);
        }
      };
      sendEmailNotification();
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Submission failed";
      console.error("Submit error:", e);
      toast.error(errorMsg);
    }
  };

  const submitQuick = async () => {
    if (!user || !profile) {
      toast.error("Profile not complete");
      return;
    }
    try {
      // Step 1: Update profile with potentially new pay date
      if (payDate && payDate !== profile.next_pay_date) {
        const { error: profileErr } = await supabase.from("profiles").update({ next_pay_date: payDate }).eq("id", user.id);
        if (profileErr) throw new Error(`Profile update failed: ${profileErr.message}`);
      }
      
      // Step 2: Create loan application
      const { data: loan, error: lErr } = await supabase.from("loan_applications").insert({
        user_id: user.id, principal: amount, term_days: term,
        initiation_fee: breakdown.initiationFee, service_fee: breakdown.serviceFee,
        interest: breakdown.interest, total_repayment: breakdown.total,
        repayment_date: payDate, status: "pending",
      }).select().single();
      
      if (lErr) {
        // Handle specific error messages
        const errorMsg = lErr.message;
        if (errorMsg.includes("Monthly borrowing cap") || errorMsg.includes("R1000 exceeded")) {
          throw new Error("You've reached your R1,000 monthly borrowing limit. Please try again next month.");
        } else if (errorMsg.includes("between R100 and R1000")) {
          throw new Error("Loan amount must be between R100 and R1,000.");
        } else {
          throw new Error(`Loan application failed: ${errorMsg}`);
        }
      }
      if (!loan) throw new Error("No loan data returned after creation");

      // Step 3: Upload documents (only stmt and slip for returning clients)
      const uploadPromises = [];
      if (docStmt) uploadPromises.push(upload(user.id, loan.id, docStmt, "bank_statement"));
      if (docSlip) uploadPromises.push(upload(user.id, loan.id, docSlip, "payslip"));
      
      if (uploadPromises.length > 0) {
        const uploadResults = await Promise.allSettled(uploadPromises);
        const failedUploads = uploadResults.filter(r => r.status === "rejected");
        if (failedUploads.length > 0) {
          console.error("Document uploads failed:", failedUploads);
          // Don't fail the whole submission if doc upload fails - log but continue
          // toast.warning(`Some documents could not be uploaded. Contact support if you don't receive confirmation.`);
        }
      }

      setSubmittedLoan(loan as InvoiceLoan);
      setInvoiceClient({ full_name: profile.full_name, surname: profile.surname, email: user.email, phone: null });
      setSubmitted(true);
      toast.success("Application submitted successfully!");
      
      // Send email notification to admin
      const sendEmailNotification = async () => {
        try {
          const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
          const apiKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
          
          const response = await fetch(`${supabaseUrl}/functions/v1/send-loan-notification`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({ record: loan }),
          });
          
          if (!response.ok) {
            const error = await response.text();
            console.error('Email notification error:', error);
          } else {
            console.log('Email notification sent successfully');
          }
        } catch (err) {
          console.error('Failed to send email notification:', err);
        }
      };
      sendEmailNotification();
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Submission failed";
      console.error("SubmitQuick error:", e);
      toast.error(errorMsg);
    }
  };

  if (submitted) {
    return (
      <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.94), oklch(0.28 0.12 258 / 0.9))" className="min-h-screen pt-32 pb-20 text-white flex items-center">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-20 h-20 rounded-full bg-emerald mx-auto flex items-center justify-center mb-6 shadow-glow">
            <Check className="w-10 h-10 text-emerald-foreground" />
          </motion.div>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Application Pending Review</h1>
          <p className="mt-4 text-white/80 text-lg">We've received your application. A representative from Staff Credit will assist you shortly.</p>
          <p className="mt-4 text-white/80 text-lg">We've received your application. A representative from Staff Credit will assist you shortly.</p>
          {submittedLoan ? (
            <div className="mt-8 text-left">
              <div className="text-sm text-white/70 mb-2 flex items-center gap-2"><FileText className="w-4 h-4" />Your invoice has been generated automatically</div>
              <LoanInvoice loan={submittedLoan} client={invoiceClient} />
            </div>
          ) : (
            <div className="glass rounded-2xl p-6 mt-8 text-left">
              <div className="flex items-center justify-between text-white/80"><span>Loan amount</span><span className="font-display font-bold">{formatZAR(amount)}</span></div>
              <div className="flex items-center justify-between text-white/80 mt-2"><span>Total repayment</span><span className="font-display font-bold text-emerald">{formatZAR(breakdown.total)}</span></div>
              <div className="flex items-center justify-between text-white/80 mt-2"><span>Due on</span><span className="font-display font-bold">{new Date(payDate).toLocaleDateString("en-ZA")}</span></div>
            </div>
          )}
          <Button size="lg" className="mt-8 bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-8" onClick={() => navigate({ to: "/dashboard" })}>
            Go to my dashboard <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </ParallaxSection>
    );
  }

  if (loadingProfile) {
    return (
      <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(180deg, oklch(0.18 0.08 260 / 0.94), oklch(0.18 0.08 260 / 0.85))" className="min-h-screen pt-28 pb-16 text-white flex items-center justify-center">
        <p className="text-white/80">Loading…</p>
      </ParallaxSection>
    );
  }

  // ============== RETURNING CLIENT — QUICK APPLY ==============
  if (isReturning && profile) {
    return (
      <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(180deg, oklch(0.18 0.08 260 / 0.94), oklch(0.18 0.08 260 / 0.85))" className="min-h-screen pt-28 pb-16 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold">Welcome back{profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""} 👋</h1>
            <p className="text-white/70 mt-2">Your details are saved. Just confirm and submit.</p>
          </div>

          <div className="bg-card text-card-foreground rounded-3xl shadow-elegant overflow-hidden grid lg:grid-cols-3">
            <div className="lg:col-span-2 p-6 md:p-10 space-y-8">
              {/* Loan amount */}
              <div>
                <div className="flex items-center justify-between">
                  <Label>Loan Amount</Label>
                  <span className="font-display text-xl font-bold text-emerald">{formatZAR(amount)}</span>
                </div>
                <Slider min={LOAN_MIN} max={LOAN_MAX} step={50} value={[amount]} onValueChange={(v) => setAmount(v[0])} className="mt-4" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>R{LOAN_MIN}</span><span>R{LOAN_MAX.toLocaleString()}</span></div>
                <div className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-emerald/10 text-emerald border border-emerald/20">
                  <CalendarIcon className="w-3.5 h-3.5" /> {monthLabel} · 30-day term · {daysToRepay} days to repayment
                </div>
              </div>

              {/* Repayment date */}
              <div>
                <Label>Repayment Date</Label>
                <div className="relative mt-2">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input type="date" value={payDate} onChange={(e) => setPayDate(e.target.value)} className="pl-9 pointer-events-auto" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Defaults to your next payday on file ({profile.next_pay_date ? new Date(profile.next_pay_date).toLocaleDateString("en-ZA") : "—"}).</p>
              </div>

              {/* Uploads */}
              <div>
                <Label>Latest documents</Label>
                <div className="grid sm:grid-cols-2 gap-3 mt-2">
                  {[
                    { label: "Latest Payslip", file: docSlip, setFile: setDocSlip },
                    { label: "Latest Bank Statement", file: docStmt, setFile: setDocStmt },
                  ].map((d) => (
                    <label key={d.label} className="relative border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-emerald hover:bg-emerald/5 transition-all text-center">
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*,application/pdf" onChange={(e) => d.setFile(e.target.files?.[0] ?? null)} />
                      <Upload className="w-6 h-6 mx-auto text-emerald" />
                      <p className="text-xs font-medium mt-2">{d.label}</p>
                      <p className="text-xs text-muted-foreground mt-1 truncate">{d.file ? d.file.name : "Drop or browse"}</p>
                    </label>
                  ))}
                </div>
              </div>

              {/* Confirm banking details */}
              <div className="bg-muted/40 border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <UserIcon className="w-4 h-4 text-emerald" />
                  <span className="text-sm font-semibold">Banking details on file</span>
                </div>
                <dl className="grid grid-cols-3 gap-3 text-sm">
                  <div><dt className="text-xs text-muted-foreground">Bank</dt><dd className="font-medium">{profile.bank_name ?? "—"}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Account</dt><dd className="font-medium">{profile.account_number ?? "—"}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Type</dt><dd className="font-medium">{profile.account_type ?? "—"}</dd></div>
                </dl>
                <label className="flex items-start gap-2 cursor-pointer text-sm mt-4">
                  <Checkbox checked={confirmBank} onCheckedChange={(c) => setConfirmBank(c === true)} className="mt-0.5" />
                  <span>I confirm these banking details are correct for the debit on my repayment date.</span>
                </label>
                <p className="text-xs text-muted-foreground mt-2">Need to update? <a href="/dashboard" className="text-emerald underline">Edit on dashboard</a>.</p>
              </div>

              {/* Terms */}
              <div className="bg-emerald/5 border border-emerald/30 rounded-xl p-4">
                <label className="flex items-start gap-3 cursor-pointer text-sm">
                  <Checkbox checked={acceptTerms} onCheckedChange={(c) => setAcceptTerms(c === true)} className="mt-0.5" />
                  <span>I accept the <strong>Terms & Conditions</strong> and authorise Staff Credit to register a <strong>DebiCheck</strong> debit order for the repayment amount on the selected date.</span>
                </label>
              </div>

              <div className="flex justify-end pt-4 border-t border-border">
                <Button onClick={submitQuick} disabled={!quickOk} className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                  Submit application <Check className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            {/* RIGHT: summary */}
            <div className="relative p-6 md:p-8 gradient-brand text-white overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-emerald/30 blur-3xl animate-pulse-soft" />
              <div className="relative">
                <div className="flex items-center gap-2 text-emerald text-xs uppercase tracking-wider"><ShieldCheck className="w-4 h-4" />Total Repayment</div>
                <motion.div key={breakdown.total} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-4xl md:text-5xl font-bold mt-2">{formatZAR(breakdown.total)}</motion.div>
                <div className="text-white/70 text-sm mt-1">due {new Date(payDate).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}</div>
                <div className="mt-6 space-y-3">
                  {[
                    { label: "Principal", value: breakdown.principal },
                    { label: "Interest (25%)", value: breakdown.interest },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center justify-between text-sm border-b border-white/10 pb-3 last:border-0">
                      <span className="text-white/70">{r.label}</span>
                      <span className="font-display font-semibold">{formatZAR(r.value)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 glass rounded-xl p-4 text-xs text-white/80 flex items-start gap-2">
                  <FileText className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald" />
                  Pricing aligned with NCR principles. Maximum R1 000 per calendar month per client.
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParallaxSection>
    );
  }

  // ============== NEW CLIENT — FULL ONBOARDING ==============
  return (
    <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(180deg, oklch(0.18 0.08 260 / 0.94), oklch(0.18 0.08 260 / 0.85))" className="min-h-screen pt-28 pb-16 text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold">Apply for a Payday Loan</h1>
          <p className="text-white/70 mt-2">Borrow R100 – R1 000. Repay on your next payday.</p>
        </div>

        {/* Progress */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {["Loan info", "Personal", "Employment", "Banking"].map((label, i) => (
            <div key={label} className="text-center">
              <div className={`h-1.5 rounded-full mb-2 transition-colors ${i + 1 <= step ? "bg-emerald" : "bg-white/20"}`} />
              <div className={`text-xs ${i + 1 === step ? "text-emerald font-semibold" : "text-white/60"}`}>{i + 1}. {label}</div>
            </div>
          ))}
        </div>

        <div className="bg-card text-card-foreground rounded-3xl shadow-elegant overflow-hidden grid lg:grid-cols-3">
          {/* LEFT: form */}
          <div className="lg:col-span-2 p-6 md:p-10">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="font-display text-2xl font-bold">Loan calculator</h2>
                  <p className="text-muted-foreground text-sm mt-1">Choose your loan amount. Term is fixed: same-day payout, repay on the last day of {monthLabel}.</p>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <Label>Loan Amount</Label>
                      <span className="font-display text-xl font-bold text-emerald">{formatZAR(amount)}</span>
                    </div>
                    <Slider min={100} max={1000} step={50} value={[amount]} onValueChange={(v) => setAmount(v[0])} className="mt-4" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>R100</span><span>R1 000</span></div>
                    <div className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-emerald/10 text-emerald border border-emerald/20">
                      <CalendarIcon className="w-3.5 h-3.5" /> Current month: <strong className="ml-1">{monthLabel}</strong>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center justify-between">
                      <Label>Term</Label>
                      <span className="font-display text-xl font-bold">30 days <span className="text-xs text-muted-foreground font-normal">(fixed)</span></span>
                    </div>
                    <div className="mt-4 opacity-70 pointer-events-none">
                      <Slider min={1} max={30} step={1} value={[30]} disabled />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>1 day</span><span>30 days</span></div>

                    <div className="mt-5 bg-muted/40 rounded-xl p-4 border border-border">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                        <span>Today</span>
                        <span className="font-semibold text-emerald">{daysToRepay} days to repayment</span>
                        <span>Due {new Date(repaymentDate).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}</span>
                      </div>
                      <CalendarTimeline />
                    </div>
                  </div>

                  <div className="mt-8">
                    <Label>Repayment Frequency</Label>
                    <RadioGroup value="monthly" className="flex gap-4 mt-3">
                      <div className="flex items-center gap-2"><RadioGroupItem value="monthly" id="rf-m" /><Label htmlFor="rf-m" className="cursor-pointer">Monthly (payday — end of {monthLabel})</Label></div>
                    </RadioGroup>
                  </div>

                  {!user && (
                    <div className="mt-8 pt-8 border-t border-border space-y-4">
                      <p className="text-sm font-medium">Create your account to continue</p>
                      <div><Label htmlFor="ae">Email</Label><Input id="ae" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                      <div><Label htmlFor="ap">Password</Label><Input id="ap" type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                    </div>
                  )}
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="font-display text-2xl font-bold">Personal & identity details</h2>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <div><Label>Full Name</Label><Input value={fullName} onChange={(e) => setFullName(e.target.value)} /></div>
                    <div><Label>Surname</Label><Input value={surname} onChange={(e) => setSurname(e.target.value)} /></div>
                    <div className="sm:col-span-2">
                      <Label>SA ID Number</Label>
                      <Input value={idNumber} onChange={(e) => setIdNumber(e.target.value.replace(/\D/g, "").slice(0, 13))} placeholder="13 digits" />
                      {idNumber && !idValid && <p className="text-xs text-destructive mt-1">Must be exactly 13 digits.</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <Label>Marital Status</Label>
                      <Select value={marital} onValueChange={setMarital}><SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger><SelectContent>{MARITAL.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>
                    </div>
                    {marital === "Married In Community of Property" && (
                      <div className="sm:col-span-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl p-4 animate-fade-in">
                        <label className="flex items-start gap-3 cursor-pointer text-sm">
                          <Checkbox checked={spouseConsent} onCheckedChange={(c) => setSpouseConsent(c === true)} className="mt-0.5" />
                          <span>I confirm I have my spouse's written consent to enter into this credit agreement as legally required.</span>
                        </label>
                      </div>
                    )}
                    <div><Label>Street</Label><Input value={street} onChange={(e) => setStreet(e.target.value)} /></div>
                    <div><Label>Suburb</Label><Input value={suburb} onChange={(e) => setSuburb(e.target.value)} /></div>
                    <div><Label>City</Label><Input value={city} onChange={(e) => setCity(e.target.value)} /></div>
                    <div><Label>Postal Code</Label><Input value={postal} onChange={(e) => setPostal(e.target.value)} /></div>
                  </div>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="font-display text-2xl font-bold">Employment & income</h2>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <div className="sm:col-span-2">
                      <Label>Employment Status</Label>
                      <Select value={employment} onValueChange={setEmployment}><SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger><SelectContent>{EMPLOYMENT.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent></Select>
                    </div>
                    {employmentBlocked && (
                      <div className="sm:col-span-2 bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                        <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-destructive">We apologise, but under National Credit Regulator guidelines, we require a steady income source to process a short-term payday loan.</p>
                      </div>
                    )}
                    {!employmentBlocked && employment && (
                      <>
                        <div><Label>Employer Name</Label><Input value={employer} onChange={(e) => setEmployer(e.target.value)} /></div>
                        <div><Label>Employer Contact</Label><Input value={employerContact} onChange={(e) => setEmployerContact(e.target.value)} /></div>
                        <div><Label>Gross Monthly Salary</Label><Input type="number" value={gross} onChange={(e) => setGross(e.target.value)} /></div>
                        <div><Label>Net Monthly Salary</Label><Input type="number" value={net} onChange={(e) => setNet(e.target.value)} /></div>
                        <div className="sm:col-span-2"><Label>Next Pay Date</Label><div className="relative"><CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><Input type="date" value={payDate} onChange={(e) => setPayDate(e.target.value)} className="pl-9 pointer-events-auto" /></div></div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="font-display text-2xl font-bold">Banking & secure verification</h2>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <div className="sm:col-span-2"><Label>Bank Name</Label><Select value={bank} onValueChange={setBank}><SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger><SelectContent>{BANKS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label>Account Number</Label><Input value={accNum} onChange={(e) => setAccNum(e.target.value)} /></div>
                    <div><Label>Account Type</Label><Select value={accType} onValueChange={setAccType}><SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger><SelectContent>{["Savings", "Cheque", "Current"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select></div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 mt-6">
                    {[
                      { label: "ID Document", file: docId, setFile: setDocId },
                      { label: "3 Months Bank Statements", file: docStmt, setFile: setDocStmt },
                      { label: "Latest Payslip", file: docSlip, setFile: setDocSlip },
                    ].map((d) => (
                      <label key={d.label} className="relative border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-emerald hover:bg-emerald/5 transition-all text-center">
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*,application/pdf" onChange={(e) => d.setFile(e.target.files?.[0] ?? null)} />
                        <Upload className="w-6 h-6 mx-auto text-emerald" />
                        <p className="text-xs font-medium mt-2">{d.label}</p>
                        <p className="text-xs text-muted-foreground mt-1 truncate">{d.file ? d.file.name : "Drop or browse"}</p>
                      </label>
                    ))}
                  </div>
                  <div className="bg-emerald/5 border border-emerald/30 rounded-xl p-4 mt-6">
                    <label className="flex items-start gap-3 cursor-pointer text-sm">
                      <Checkbox checked={debiCheck} onCheckedChange={(c) => setDebiCheck(c === true)} className="mt-0.5" />
                      <span>I authorise Staff Credit to register a <strong>DebiCheck</strong> debit order against my account for the repayment amount on my specified pay date.</span>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button variant="outline" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              {step < 4 ? (
                !employmentBlocked && (
                  <Button onClick={proceed} disabled={(step === 1 && !step1Ok) || (step === 2 && !step2Ok) || (step === 3 && !step3Ok)} className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                    Continue <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )
              ) : (
                <Button onClick={submit} disabled={!step4Ok} className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                  Submit application <Check className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>

          {/* RIGHT: dynamic summary */}
          <div className="relative p-6 md:p-8 gradient-brand text-white overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-emerald/30 blur-3xl animate-pulse-soft" />
            <div className="relative">
              <div className="flex items-center gap-2 text-emerald text-xs uppercase tracking-wider"><ShieldCheck className="w-4 h-4" />Total Repayment</div>
              <motion.div key={breakdown.total} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-4xl md:text-5xl font-bold mt-2">{formatZAR(breakdown.total)}</motion.div>
              <div className="text-white/70 text-sm mt-1">due {new Date(repaymentDate).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}</div>
              <div className="mt-6 space-y-3">
                {[
                  { label: "Principal", value: breakdown.principal },
                  { label: "Interest (25%)", value: breakdown.interest },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between text-sm border-b border-white/10 pb-3 last:border-0">
                    <span className="text-white/70">{r.label}</span>
                    <span className="font-display font-semibold">{formatZAR(r.value)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 glass rounded-xl p-4 text-xs text-white/80 flex items-start gap-2">
                <FileText className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald" />
                Pricing aligned with NCR principles. Maximum R1 000 per calendar month per client.
              </div>
            </div>
          </div>
        </div>
      </div>
    </ParallaxSection>
  );
}

function CalendarTimeline() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const todayDate = today.getDate();
  const days = Array.from({ length: lastDay }, (_, i) => i + 1);
  return (
    <div className="grid grid-cols-10 gap-1 max-w-md">
      {days.map((d) => {
        const isToday = d === todayDate;
        const isLast = d === lastDay;
        const isPast = d < todayDate;
        const inWindow = d >= todayDate && d <= lastDay;
        return (
          <div
            key={d}
            className={`aspect-square flex items-center justify-center rounded text-[9px] font-medium transition-all ${
              isToday
                ? "bg-emerald text-emerald-foreground shadow-glow scale-110"
                : isLast
                ? "bg-primary text-primary-foreground ring-1 ring-emerald"
                : inWindow
                ? "bg-emerald/15 text-foreground"
                : isPast
                ? "bg-muted/30 text-muted-foreground/50 line-through"
                : "bg-muted/40 text-muted-foreground"
            }`}
            title={isToday ? "Today" : isLast ? "Repayment day" : ""}
          >
            {d}
          </div>
        );
      })}
    </div>
  );
}

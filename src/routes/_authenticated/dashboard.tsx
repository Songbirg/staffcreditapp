import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, LogOut, User, Bell, Wallet, History, Upload, ArrowRight, Check, AlertCircle, Clock, ExternalLink, MessageCircle, FileText } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { calculateLoan, formatZAR, MONTHLY_CAP } from "@/lib/loan";
import { LoanInvoice, type InvoiceLoan } from "@/components/LoanInvoice";
import { whatsappLink } from "@/lib/whatsapp";

type LoanRow = {
  id: string; principal: number; term_days: number; total_repayment: number;
  status: string; created_at: string; repayment_date: string | null;
  initiation_fee: number; service_fee: number; interest: number; debicheck_link: string | null;
};
type Profile = {
  full_name: string | null; surname: string | null; phone: string | null;
  bank_name: string | null; account_number: string | null; account_type: string | null;
  net_salary: number | null; next_pay_date: string | null; email: string | null;
};
type Notification = { id: string; title: string; body: string | null; read: boolean; created_at: string; loan_application_id: string | null };

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Staff Credit" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loans, setLoans] = useState<LoanRow[]>([]);
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [invoiceLoan, setInvoiceLoan] = useState<InvoiceLoan | null>(null);

  // quick-apply state
  const [amount, setAmount] = useState(500);
  const [quickOpen, setQuickOpen] = useState(false);
  const [stmt, setStmt] = useState<File | null>(null);
  const [slip, setSlip] = useState<File | null>(null);
  const [confirmInfo, setConfirmInfo] = useState(false);
  const [confirmBank, setConfirmBank] = useState(false);

  const breakdown = useMemo(() => calculateLoan(amount), [amount]);

  const monthUsed = useMemo(() => {
    const now = new Date();
    return loans
      .filter((l) => ["new", "pending", "approved", "unpaid"].includes(l.status) && new Date(l.created_at).getMonth() === now.getMonth() && new Date(l.created_at).getFullYear() === now.getFullYear())
      .reduce((s, l) => s + Number(l.principal), 0);
  }, [loans]);
  const remaining = Math.max(0, MONTHLY_CAP - monthUsed);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;
      setUserId(data.user.id);
      const [p, l, n, r] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", data.user.id).maybeSingle(),
        supabase.from("loan_applications").select("*").eq("user_id", data.user.id).order("created_at", { ascending: false }),
        supabase.from("notifications").select("*").eq("user_id", data.user.id).order("created_at", { ascending: false }).limit(10),
        supabase.from("user_roles").select("role").eq("user_id", data.user.id),
      ]);
      setProfile(p.data as Profile | null);
      setLoans((l.data ?? []) as LoanRow[]);
      setNotifs((n.data ?? []) as Notification[]);
      setIsAdmin(((r.data ?? []) as { role: string }[]).some((x) => x.role === "admin"));
    })();
  }, []);

  // Realtime
  useEffect(() => {
    if (!userId) return;
    const ch = supabase
      .channel(`dash-${userId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "loan_applications", filter: `user_id=eq.${userId}` }, (payload) => {
        setLoans((curr) => {
          if (payload.eventType === "INSERT") return [payload.new as LoanRow, ...curr];
          if (payload.eventType === "UPDATE") return curr.map((l) => l.id === (payload.new as LoanRow).id ? (payload.new as LoanRow) : l);
          return curr;
        });
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, (payload) => {
        const n = payload.new as Notification;
        setNotifs((c) => [n, ...c]);
        toast.success(n.title, {
          description: n.body ?? undefined,
          action: { label: "WhatsApp", onClick: () => window.open(whatsappLink(`${n.title}\n${n.body ?? ""}`), "_blank") },
          duration: 8000,
        });
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [userId]);

  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/" }); };

  const upload = async (loanId: string, file: File, type: string) => {
    if (!userId) throw new Error("User not authenticated");
    const ext = file.name.split(".").pop() ?? "bin";
    const path = `${userId}/${loanId}/${type}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("loan-documents").upload(path, file);
    if (error) throw new Error(`Storage upload failed: ${error.message}`);
    const { error: docErr } = await supabase.from("documents").insert({ user_id: userId, loan_application_id: loanId, doc_type: type, storage_path: path, file_name: file.name });
    if (docErr) throw new Error(`Document record creation failed: ${docErr.message}`);
  };

  const quickApply = async () => {
    if (!userId) {
      toast.error("User not authenticated");
      return;
    }
    if (amount > remaining) {
      toast.error(`Only ${formatZAR(remaining)} remaining this month`);
      return;
    }
    try {
      const { data: loan, error } = await supabase.from("loan_applications").insert({
        user_id: userId, principal: amount, term_days: 30,
        initiation_fee: breakdown.initiationFee, service_fee: breakdown.serviceFee, interest: breakdown.interest,
        total_repayment: breakdown.total, repayment_date: profile?.next_pay_date, status: "pending",
      }).select().single();
      
      if (error) {
        // Handle specific error messages
        const errorMsg = error.message;
        if (errorMsg.includes("Monthly borrowing cap") || errorMsg.includes("R1000 exceeded")) {
          throw new Error("You've reached your R1,000 monthly borrowing limit. Please try again next month.");
        } else if (errorMsg.includes("between R100 and R1000")) {
          throw new Error("Loan amount must be between R100 and R1,000.");
        } else {
          throw new Error(`Loan application failed: ${errorMsg}`);
        }
      }
      if (!loan) throw new Error("No loan data returned after creation");
      
      if (loan) {
        const uploadPromises = [];
        if (stmt) uploadPromises.push(upload(loan.id, stmt, "bank_statement"));
        if (slip) uploadPromises.push(upload(loan.id, slip, "payslip"));
        
        if (uploadPromises.length > 0) {
          const uploadResults = await Promise.allSettled(uploadPromises);
          const failedUploads = uploadResults.filter(r => r.status === "rejected");
          if (failedUploads.length > 0) {
            console.error("Document uploads failed:", failedUploads);
            // Don't fail the whole submission - log but continue
          }
        }
      }
      
      toast.success("Application submitted successfully!");
      setQuickOpen(false); setStmt(null); setSlip(null); setConfirmBank(false); setConfirmInfo(false);
      
      // Send WhatsApp notification to admin
      try {
        const message = encodeURIComponent('🎯 Staff Credit: You have a new loan application!');
        const apiKey = 'YOUR_CALLMEBOT_API_KEY'; // Replace with your actual API key
        await fetch(`https://api.callmebot.com/whatsapp.php?phone=+27621651746&text=${message}&apikey=${apiKey}`);
      } catch (error) {
        console.error('Failed to send WhatsApp notification:', error);
      }
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Failed";
      console.error("quickApply error:", e);
      toast.error(errorMsg);
    }
  };

  const profileComplete = !!(profile?.full_name && profile?.bank_name && profile?.next_pay_date);

  const STATUS_COLOR: Record<string, string> = {
    new: "bg-blue-500/10 text-blue-500 border-blue-500/30",
    pending: "bg-amber-500/10 text-amber-600 border-amber-500/30",
    approved: "bg-emerald/10 text-emerald border-emerald/30",
    declined: "bg-destructive/10 text-destructive border-destructive/30",
    paid: "bg-emerald/15 text-emerald border-emerald/40",
    unpaid: "bg-orange-500/10 text-orange-500 border-orange-500/30",
  };

  return (
    <div className="min-h-screen bg-muted/30 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">Hi {profile?.full_name?.split(" ")[0] ?? "there"} 👋</h1>
            <p className="text-muted-foreground mt-1">Your loans, your money, your dashboard.</p>
          </div>
          <div className="flex gap-2">
            {isAdmin && <Link to="/admin"><Button variant="outline">Admin</Button></Link>}
            <Button variant="outline" onClick={signOut}><LogOut className="w-4 h-4 mr-1.5" />Sign out</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Available this month", v: formatZAR(remaining), icon: Wallet, gradient: true },
            { label: "Used this month", v: formatZAR(monthUsed), icon: History },
            { label: "Active loans", v: String(loans.filter((l) => ["pending", "approved", "unpaid"].includes(l.status)).length), icon: Clock },
            { label: "Unread notifications", v: String(notifs.filter((n) => !n.read).length), icon: Bell },
          ].map((s) => (
            <div key={s.label} className={`relative overflow-hidden rounded-2xl p-5 border border-border ${s.gradient ? "gradient-brand text-white" : "bg-card"}`}>
              <s.icon className={`w-5 h-5 ${s.gradient ? "text-emerald" : "text-muted-foreground"}`} />
              <div className={`text-xs mt-2 ${s.gradient ? "text-white/70" : "text-muted-foreground"}`}>{s.label}</div>
              <div className="font-display text-2xl font-bold mt-1">{s.v}</div>
            </div>
          ))}
        </div>

        {/* Quick calculator */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 shadow-elegant">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-xl font-bold">Quick apply</h2>
              <p className="text-sm text-muted-foreground">Use the slider, then confirm.</p>
            </div>
            <span className="text-xs text-muted-foreground">Up to {formatZAR(remaining)} remaining</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <div className="flex items-center justify-between"><Label>Loan amount</Label><span className="font-display text-2xl font-bold text-emerald">{formatZAR(amount)}</span></div>
              <Slider min={100} max={Math.max(100, remaining)} step={50} value={[amount]} onValueChange={(v) => setAmount(v[0])} className="mt-3" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>R100</span><span>{formatZAR(Math.max(100, remaining))}</span></div>
            </div>
            <div className="gradient-brand text-white rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs text-white/70"><span>Total Repayment</span><span>due on payday</span></div>
              <div className="font-display text-3xl font-bold mt-1">{formatZAR(breakdown.total)}</div>
              <div className="mt-3 space-y-1.5 text-xs text-white/80">
                <div className="flex justify-between"><span>Initiation</span><span>{formatZAR(breakdown.initiationFee)}</span></div>
                <div className="flex justify-between"><span>Service fee</span><span>{formatZAR(breakdown.serviceFee)}</span></div>
                <div className="flex justify-between"><span>Interest (25%)</span><span>{formatZAR(breakdown.interest)}</span></div>
              </div>
              <Button
                onClick={() => profileComplete ? setQuickOpen(true) : navigate({ to: "/apply" })}
                disabled={remaining < 100}
                className="w-full mt-4 bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow"
              >
                {profileComplete ? "Apply Now" : "Complete profile to apply"} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="my-loans" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="my-loans">My loans</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Alerts {notifs.filter(n => !n.read).length > 0 && <Badge variant="destructive" className="ml-1 h-4 px-1.5 text-[10px]">{notifs.filter(n => !n.read).length}</Badge>}</TabsTrigger>
          </TabsList>

          <TabsContent value="my-loans" className="mt-4">
            <div className="bg-card border border-border rounded-2xl shadow-elegant">
              {loans.length === 0 ? (
                <div className="p-10 text-center">
                  <Wallet className="w-10 h-10 mx-auto text-muted-foreground" />
                  <p className="mt-3 text-muted-foreground">No loans yet.</p>
                  <Link to="/apply"><Button className="mt-4 bg-emerald text-emerald-foreground hover:bg-emerald/90"><Plus className="w-4 h-4 mr-1" />Apply for your first loan</Button></Link>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {["new", "pending", "approved", "unpaid", "paid", "declined"].map((status) => {
                    const group = loans.filter((l) => l.status === status);
                    if (!group.length) return null;
                    return (
                      <div key={status} className="p-4">
                        <div className="flex items-center gap-2 mb-3"><Badge className={`${STATUS_COLOR[status]} border capitalize`}>{status}</Badge><span className="text-xs text-muted-foreground">{group.length} loan{group.length > 1 ? "s" : ""}</span></div>
                        <div className="space-y-2">
                          {group.map((l) => (
                            <motion.div key={l.id} layout className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-muted/40 hover:bg-muted transition-colors">
                              <div>
                                <div className="font-display font-bold text-lg">{formatZAR(Number(l.principal))}</div>
                                <div className="text-xs text-muted-foreground">{new Date(l.created_at).toLocaleDateString("en-ZA")} · {l.term_days}d</div>
                              </div>
                              <div className="flex items-center gap-3">
                                {l.debicheck_link && (
                                  <a href={l.debicheck_link} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-semibold text-emerald hover:underline">
                                    DebiCheck <ExternalLink className="w-3 h-3 ml-1" />
                                  </a>
                                )}
                                <a href={whatsappLink(`Loan ${formatZAR(Number(l.principal))} — status: ${l.status}${l.debicheck_link ? `\nDebiCheck: ${l.debicheck_link}` : ""}`)} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-semibold text-emerald hover:underline">
                                  <MessageCircle className="w-3.5 h-3.5 mr-1" />WhatsApp
                                </a>
                                <button onClick={() => setInvoiceLoan(l as InvoiceLoan)} className="inline-flex items-center text-xs font-semibold text-emerald hover:underline">
                                  <FileText className="w-3.5 h-3.5 mr-1" />Invoice
                                </button>
                                <div className="text-right">
                                  <div className="text-xs text-muted-foreground">Total due</div>
                                  <div className="font-semibold">{formatZAR(Number(l.total_repayment))}</div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile" className="mt-4">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-emerald/15 flex items-center justify-center"><User className="w-6 h-6 text-emerald" /></div>
                <div>
                  <div className="font-display font-bold">{profile?.full_name ?? "—"} {profile?.surname ?? ""}</div>
                  <div className="text-sm text-muted-foreground">{profile?.email}</div>
                </div>
              </div>
              {!profileComplete && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-4 flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                  <div className="text-sm">Your profile is incomplete. <Link to="/apply" className="text-emerald font-semibold underline">Complete it now</Link> to apply for loans.</div>
                </div>
              )}
              <dl className="grid sm:grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted-foreground text-xs">Bank</dt><dd className="font-medium">{profile?.bank_name ?? "—"}</dd></div>
                <div><dt className="text-muted-foreground text-xs">Account</dt><dd className="font-medium">{profile?.account_number ?? "—"} · {profile?.account_type ?? "—"}</dd></div>
                <div><dt className="text-muted-foreground text-xs">Net salary</dt><dd className="font-medium">{profile?.net_salary ? formatZAR(Number(profile.net_salary)) : "—"}</dd></div>
                <div><dt className="text-muted-foreground text-xs">Next payday</dt><dd className="font-medium">{profile?.next_pay_date ? new Date(profile.next_pay_date).toLocaleDateString("en-ZA") : "—"}</dd></div>
              </dl>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-4">
            <div className="bg-card border border-border rounded-2xl shadow-elegant divide-y divide-border">
              {notifs.length === 0 && <div className="p-8 text-center text-muted-foreground">No notifications yet.</div>}
              {notifs.map((n) => {
                const linkMatch = n.body?.match(/https?:\/\/\S+/);
                const link = linkMatch?.[0];
                return (
                  <div key={n.id} className={`p-4 ${!n.read ? "bg-emerald/5" : ""}`}>
                    <div className="flex items-center gap-2"><Bell className="w-4 h-4 text-emerald" /><span className="font-semibold text-sm">{n.title}</span><span className="text-xs text-muted-foreground ml-auto">{new Date(n.created_at).toLocaleString("en-ZA")}</span></div>
                    {n.body && <p className="text-sm text-muted-foreground mt-1 whitespace-pre-line">{n.body}</p>}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {link && (
                        <a href={link} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-semibold text-emerald hover:underline">
                          Open DebiCheck <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      )}
                      <a href={whatsappLink(`${n.title}\n${n.body ?? ""}`)} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-semibold text-emerald hover:underline">
                        <MessageCircle className="w-3.5 h-3.5 mr-1" />Share on WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick apply modal */}
        <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Confirm your loan application</DialogTitle>
              <DialogDescription>Review your details and upload latest documents.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="gradient-brand rounded-xl p-4 text-white">
                <div className="flex items-center justify-between"><span className="text-sm text-white/70">Loan</span><span className="font-display font-bold">{formatZAR(amount)}</span></div>
                <div className="flex items-center justify-between mt-1"><span className="text-sm text-white/70">Total due</span><span className="font-display font-bold text-emerald">{formatZAR(breakdown.total)}</span></div>
                <div className="flex items-center justify-between mt-1"><span className="text-sm text-white/70">Due on</span><span className="text-sm font-semibold">{profile?.next_pay_date ? new Date(profile.next_pay_date).toLocaleDateString("en-ZA") : "—"}</span></div>
              </div>
              <label className="flex items-start gap-2 cursor-pointer text-sm"><Checkbox checked={confirmInfo} onCheckedChange={(c) => setConfirmInfo(c === true)} /><span>I confirm my registered personal & employment information is up to date.</span></label>
              <label className="flex items-start gap-2 cursor-pointer text-sm"><Checkbox checked={confirmBank} onCheckedChange={(c) => setConfirmBank(c === true)} /><span>I confirm my banking details ({profile?.bank_name} · {profile?.account_number}) are correct for this debit.</span></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="border-2 border-dashed rounded-xl p-3 text-center cursor-pointer hover:border-emerald hover:bg-emerald/5 transition">
                  <input type="file" className="hidden" accept="image/*,application/pdf" onChange={(e) => setStmt(e.target.files?.[0] ?? null)} />
                  <Upload className="w-5 h-5 mx-auto text-emerald" />
                  <p className="text-xs font-medium mt-1">Bank Statement</p>
                  <p className="text-[10px] text-muted-foreground truncate">{stmt?.name ?? "Click to upload"}</p>
                </label>
                <label className="border-2 border-dashed rounded-xl p-3 text-center cursor-pointer hover:border-emerald hover:bg-emerald/5 transition">
                  <input type="file" className="hidden" accept="image/*,application/pdf" onChange={(e) => setSlip(e.target.files?.[0] ?? null)} />
                  <Upload className="w-5 h-5 mx-auto text-emerald" />
                  <p className="text-xs font-medium mt-1">Latest Payslip</p>
                  <p className="text-[10px] text-muted-foreground truncate">{slip?.name ?? "Click to upload"}</p>
                </label>
              </div>
              <Button onClick={quickApply} disabled={!confirmInfo || !confirmBank || !stmt || !slip} className="w-full bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                <Check className="w-4 h-4 mr-1.5" />Submit application
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Invoice modal */}
        <Dialog open={!!invoiceLoan} onOpenChange={(o) => { if (!o) setInvoiceLoan(null); }}>
          <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto p-0 border-0 bg-transparent shadow-none">
            <DialogHeader className="sr-only"><DialogTitle>Loan invoice</DialogTitle></DialogHeader>
            {invoiceLoan && (
              <LoanInvoice
                loan={invoiceLoan}
                client={profile ? { full_name: profile.full_name, surname: profile.surname, email: profile.email, phone: profile.phone } : null}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

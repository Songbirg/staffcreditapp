import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { Check, X, Users, Wallet, Clock, AlertCircle, ShieldAlert, MessageSquare, ExternalLink, User, Briefcase, Landmark, FileText, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend, ComposedChart } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { deleteUserAccount, deleteAuditLog, clearAuditLogs } from "@/lib/admin.functions";
import { formatZAR } from "@/lib/loan";

type Loan = {
  id: string; user_id: string; principal: number; term_days: number; total_repayment: number;
  status: string; created_at: string; repayment_date: string | null; admin_notes: string | null;
  initiation_fee: number; service_fee: number; interest: number; debicheck_link: string | null;
  decided_at: string | null; paid_at: string | null;
};
type Profile = {
  id: string; full_name: string | null; surname: string | null; email: string | null;
  sa_id_number: string | null; marital_status: string | null; spouse_consent: boolean | null;
  street: string | null; suburb: string | null; city: string | null; postal_code: string | null;
  employment_status: string | null; employer_name: string | null;
  gross_salary: number | null; net_salary: number | null; next_pay_date: string | null;
  bank_name: string | null; account_number: string | null; account_type: string | null;
  profile_completed: boolean | null;
};
type Doc = { id: string; doc_type: string; storage_path: string; file_name: string | null; loan_application_id: string | null; user_id: string };
type AuditRow = { id: string; admin_email: string | null; action: string; details: string | null; target_user_id: string | null; created_at: string };

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Staff Credit" }] }),
  component: AdminPage,
});

const STATUS_COLOR: Record<string, string> = {
  new: "bg-blue-500/10 text-blue-500 border-blue-500/30",
  pending: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  approved: "bg-emerald/10 text-emerald border-emerald/30",
  declined: "bg-destructive/10 text-destructive border-destructive/30",
  paid: "bg-emerald/15 text-emerald border-emerald/40",
  unpaid: "bg-orange-500/10 text-orange-500 border-orange-500/30",
};

const ACTION_COLOR: Record<string, string> = {
  loan_approved: "bg-emerald/10 text-emerald border-emerald/30",
  loan_declined: "bg-destructive/10 text-destructive border-destructive/30",
  loan_paid: "bg-emerald/15 text-emerald border-emerald/40",
  loan_unpaid: "bg-orange-500/10 text-orange-500 border-orange-500/30",
  document_review: "bg-blue-500/10 text-blue-500 border-blue-500/30",
};

const fmtDate = (d: string | null) => d ? new Date(d).toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const fmtDateTime = (d: string | null) => d ? new Date(d).toLocaleString("en-ZA", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

function AdminPage() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [docs, setDocs] = useState<Doc[]>([]);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [detailUser, setDetailUser] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [debicheck, setDebicheck] = useState("");
  const [adminId, setAdminId] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [audit, setAudit] = useState<AuditRow[]>([]);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) { navigate({ to: "/auth" }); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
      const admin = (roles ?? []).some((r) => r.role === "admin");
      setIsAdmin(admin);
      if (!admin) return;
      setAdminId(u.user.id);
      setAdminEmail(u.user.email ?? null);
      const [l, p, d, a] = await Promise.all([
        supabase.from("loan_applications").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("*"),
        supabase.from("documents").select("*"),
        supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(200),
      ]);
      setLoans((l.data ?? []) as Loan[]);
      const pm: Record<string, Profile> = {};
      (p.data ?? []).forEach((pr) => { pm[pr.id] = pr as Profile; });
      setProfiles(pm);
      setDocs((d.data ?? []) as Doc[]);
      setAudit((a.data ?? []) as AuditRow[]);
    })();
  }, [navigate]);


  // realtime
  useEffect(() => {
    if (!isAdmin) return;
    const ch = supabase.channel("admin-loans")
      .on("postgres_changes", { event: "*", schema: "public", table: "loan_applications" }, (payload) => {
        setLoans((curr) => {
          if (payload.eventType === "INSERT") return [payload.new as Loan, ...curr];
          if (payload.eventType === "UPDATE") return curr.map((l) => l.id === (payload.new as Loan).id ? payload.new as Loan : l);
          if (payload.eventType === "DELETE") return curr.filter((l) => l.id !== (payload.old as Loan).id);
          return curr;
        });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "documents" }, (payload) => {
        setDocs((curr) => {
          if (payload.eventType === "INSERT") return [payload.new as Doc, ...curr];
          if (payload.eventType === "DELETE") return curr.filter((d) => d.id !== (payload.old as Doc).id);
          return curr;
        });
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "audit_logs" }, (payload) => {
        setAudit((curr) => {
          const row = payload.new as AuditRow;
          if (curr.some((a) => a.id === row.id)) return curr;
          return [row, ...curr];
        });
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [isAdmin]);

  const logAction = async (action: string, opts: { loanId?: string | null; targetUserId?: string | null; details?: string }) => {
    if (!adminId) return;
    await supabase.from("audit_logs").insert({
      admin_id: adminId,
      admin_email: adminEmail,
      action,
      loan_application_id: opts.loanId ?? null,
      target_user_id: opts.targetUserId ?? null,
      details: opts.details ?? null,
    });
  };

  const decide = async (loan: Loan, status: "approved" | "declined" | "paid" | "unpaid") => {
    const patch: { status: typeof status; admin_notes: string | null; decided_at: string; debicheck_link?: string } = { status, admin_notes: note || loan.admin_notes, decided_at: new Date().toISOString() };
    if (debicheck.trim()) patch.debicheck_link = debicheck.trim();
    const { error } = await supabase.from("loan_applications").update(patch).eq("id", loan.id);
    if (error) return toast.error(error.message);
    const client = profiles[loan.user_id];
    const who = client ? `${client.full_name ?? ""} ${client.surname ?? ""}`.trim() || client.email || loan.user_id : loan.user_id;
    await logAction(`loan_${status}`, {
      loanId: loan.id,
      targetUserId: loan.user_id,
      details: `${status.toUpperCase()} ${formatZAR(Number(loan.principal))} loan for ${who}${note ? ` · note: ${note}` : ""}`,
    });
    toast.success(`Loan ${status}`);
    setSelectedLoan(null); setNote(""); setDebicheck("");
  };

  const openDoc = async (path: string, doc?: Doc) => {
    const { data } = await supabase.storage.from("loan-documents").createSignedUrl(path, 60 * 5);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank");
    if (doc) {
      const client = profiles[doc.user_id];
      const who = client ? `${client.full_name ?? ""} ${client.surname ?? ""}`.trim() || client.email || doc.user_id : doc.user_id;
      await logAction("document_review", {
        loanId: doc.loan_application_id,
        targetUserId: doc.user_id,
        details: `Reviewed ${doc.doc_type}${doc.file_name ? ` (${doc.file_name})` : ""} for ${who}`,
      });
    }
  };

  const delUserFn = useServerFn(deleteUserAccount);
  const delLogFn = useServerFn(deleteAuditLog);
  const clearLogsFn = useServerFn(clearAuditLogs);

  const removeUser = async (userId: string) => {
    try {
      await delUserFn({ data: { userId } });
      setProfiles((curr) => { const next = { ...curr }; delete next[userId]; return next; });
      setLoans((curr) => curr.filter((l) => l.user_id !== userId));
      setDocs((curr) => curr.filter((d) => d.user_id !== userId));
      setAudit((curr) => curr.filter((a) => a.target_user_id !== userId));
      setDetailUser(null);
      toast.success("User and all their records deleted");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to delete user");
    }
  };

  const removeLog = async (id: string) => {
    try {
      await delLogFn({ data: { id } });
      setAudit((curr) => curr.filter((a) => a.id !== id));
      toast.success("Log entry deleted");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to delete log");
    }
  };

  const clearLogs = async () => {
    try {
      await clearLogsFn({});
      setAudit([]);
      toast.success("Audit log cleared");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to clear logs");
    }
  };


  const stats = useMemo(() => {
    const total = loans.filter((l) => ["approved", "paid", "unpaid"].includes(l.status)).reduce((s, l) => s + Number(l.principal), 0);
    const outstanding = loans.filter((l) => ["approved", "unpaid"].includes(l.status)).reduce((s, l) => s + Number(l.total_repayment), 0);
    const paid = loans.filter((l) => l.status === "paid").reduce((s, l) => s + Number(l.total_repayment), 0);
    const defaults = loans.filter((l) => l.status === "unpaid").length;
    return { total, outstanding, paid, defaults };
  }, [loans]);

  const statusBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    loans.forEach((l) => { map[l.status] = (map[l.status] ?? 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [loans]);

  // Month-to-month performance: spent (disbursed), collected, outstanding
  const monthly = useMemo(() => {
    const m: Record<string, { key: string; label: string; spent: number; collected: number; outstanding: number; defaults: number }> = {};
    const bucket = (d: string) => {
      const dt = new Date(d);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
      if (!m[key]) m[key] = { key, label: dt.toLocaleDateString("en-ZA", { month: "short", year: "2-digit" }), spent: 0, collected: 0, outstanding: 0, defaults: 0 };
      return m[key];
    };
    loans.forEach((l) => {
      if (["approved", "paid", "unpaid"].includes(l.status)) bucket(l.created_at).spent += Number(l.principal);
      if (l.status === "paid") bucket(l.paid_at ?? l.decided_at ?? l.created_at).collected += Number(l.total_repayment);
      if (["approved", "unpaid"].includes(l.status)) bucket(l.created_at).outstanding += Number(l.total_repayment);
      if (l.status === "unpaid") bucket(l.created_at).defaults += 1;
    });
    return Object.values(m).sort((a, b) => a.key.localeCompare(b.key));
  }, [loans]);

  if (isAdmin === null) return <div className="min-h-screen pt-32 text-center">Loading…</div>;
  if (!isAdmin) return (
    <div className="min-h-screen pt-32 px-4 text-center">
      <ShieldAlert className="w-12 h-12 mx-auto text-destructive" />
      <h1 className="font-display text-3xl font-bold mt-3">Admin access required</h1>
      <p className="text-muted-foreground mt-2">Your account isn't authorised for the admin dashboard.</p>
      <Button onClick={() => navigate({ to: "/dashboard" })} className="mt-6">Back to my dashboard</Button>
    </div>
  );

  const queue = loans.filter((l) => ["new", "pending"].includes(l.status));
  const paidLoans = loans.filter((l) => l.status === "paid");
  const unpaidLoans = loans.filter((l) => l.status === "unpaid");

  return (
    <div className="min-h-screen bg-muted/30 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">Admin dashboard</h1>
            <p className="text-muted-foreground mt-1">Approve, decline, track. Real-time loan management.</p>
          </div>
          <Button variant="outline" onClick={() => navigate({ to: "/dashboard" })}>Client view</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { l: "Total disbursed", v: formatZAR(stats.total), icon: Wallet, grad: true, hint: "Principal lent on approved, paid & unpaid loans" },
            { l: "Outstanding", v: formatZAR(stats.outstanding), icon: Clock, hint: "Still owed on approved & unpaid loans" },
            { l: "Collected", v: formatZAR(stats.paid), icon: Check, hint: "Total repayments received on paid loans" },
            { l: "Defaults", v: String(stats.defaults), icon: AlertCircle, hint: "Loans marked unpaid" },
          ].map((s) => (
            <div key={s.l} title={s.hint} className={`rounded-2xl p-5 border border-border ${s.grad ? "gradient-brand text-white" : "bg-card"}`}>
              <s.icon className={`w-5 h-5 ${s.grad ? "text-emerald" : "text-muted-foreground"}`} />
              <div className={`text-xs mt-2 ${s.grad ? "text-white/70" : "text-muted-foreground"}`}>{s.l}</div>
              <div className="font-display text-2xl font-bold mt-1">{s.v}</div>
            </div>
          ))}
        </div>

        {/* MONTH-TO-MONTH PERFORMANCE */}
        <div className="bg-card border border-border rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display font-semibold">Month-to-month performance</h3>
            <Badge variant="outline" className="text-emerald border-emerald/40">Live</Badge>
          </div>
          <p className="text-xs text-muted-foreground mb-4">How much was spent (disbursed), how much was collected, and what remains outstanding each month.</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthly} margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="label" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={(v: number) => `R${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
                <Tooltip content={<MoneyTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Bar name="Spent (disbursed)" dataKey="spent" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar name="Collected" dataKey="collected" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Line name="Outstanding" type="monotone" dataKey="outstanding" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            <Legendish color="#3b82f6" label="Spent / disbursed" desc="Principal paid out to clients" />
            <Legendish color="#10b981" label="Collected" desc="Repayments received back" />
            <Legendish color="#f59e0b" label="Outstanding" desc="Money still owed to Staff Credit" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 mb-6">
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5">
            <h3 className="font-display font-semibold mb-1">Monthly disbursement vs collection</h3>
            <p className="text-xs text-muted-foreground mb-3">Hover any bar to see the exact rand amounts for that month.</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="label" fontSize={12} />
                  <YAxis fontSize={12} tickFormatter={(v: number) => `R${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
                  <Tooltip content={<MoneyTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar name="Spent" dataKey="spent" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar name="Collected" dataKey="collected" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="font-display font-semibold mb-1">Loan status breakdown</h3>
            <p className="text-xs text-muted-foreground mb-3">Share of all applications by status.</p>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusBreakdown} dataKey="value" nameKey="name" outerRadius={70} label={(e) => `${e.name}: ${e.value}`} fontSize={11}>
                    {statusBreakdown.map((entry, i) => <Cell key={i} fill={pieColor(entry.name)} />)}
                  </Pie>
                  <Tooltip formatter={(v: number, n: string) => [`${v} loan${v === 1 ? "" : "s"}`, n]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {statusBreakdown.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-sm" style={{ background: pieColor(s.name) }} />
                  <span className="capitalize text-muted-foreground">{s.name}</span>
                  <span className="font-semibold ml-auto">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Tabs defaultValue="queue">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="queue">Queue ({queue.length})</TabsTrigger>
            <TabsTrigger value="all">All loans ({loans.length})</TabsTrigger>
            <TabsTrigger value="repayments">Repayments ({paidLoans.length + unpaidLoans.length})</TabsTrigger>
            <TabsTrigger value="users">Clients ({Object.keys(profiles).length})</TabsTrigger>
            <TabsTrigger value="audit">Audit log ({audit.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="mt-4">
            <LoansTable loans={queue} profiles={profiles} onSelect={setSelectedLoan} />
          </TabsContent>
          <TabsContent value="all" className="mt-4">
            <LoansTable loans={loans} profiles={profiles} onSelect={setSelectedLoan} />
          </TabsContent>

          <TabsContent value="repayments" className="mt-4 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <RepaymentLog title="Paid loans" tone="emerald" icon={CheckCircle2} loans={paidLoans} profiles={profiles} onSelect={(l) => setDetailUser(l.user_id)} />
              <RepaymentLog title="Unpaid / overdue loans" tone="orange" icon={XCircle} loans={unpaidLoans} profiles={profiles} onSelect={(l) => setDetailUser(l.user_id)} />
            </div>
            {/* Measures taken against outstanding loans */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-1"><AlertCircle className="w-4 h-4 text-orange-500" />Measures taken against outstanding loans</h3>
              <p className="text-xs text-muted-foreground mb-4">Real-time record of actions / notes logged on overdue accounts.</p>
              {unpaidLoans.length === 0 ? (
                <p className="text-sm text-muted-foreground">No outstanding loans. 🎉</p>
              ) : (
                <div className="divide-y divide-border">
                  {unpaidLoans.map((l) => (
                    <div key={l.id} className="py-3 flex items-start justify-between gap-4">
                      <div>
                        <button onClick={() => setDetailUser(l.user_id)} className="font-semibold hover:text-emerald transition-colors">
                          {profiles[l.user_id]?.full_name ?? "—"} {profiles[l.user_id]?.surname ?? ""}
                        </button>
                        <div className="text-xs text-muted-foreground mt-0.5">Owes {formatZAR(Number(l.total_repayment))} · due {fmtDate(l.repayment_date)}</div>
                        <div className="text-sm mt-1">{l.admin_notes ? <span>{l.admin_notes}</span> : <span className="text-muted-foreground italic">No measure logged yet</span>}</div>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => { setSelectedLoan(l); setNote(l.admin_notes ?? ""); }}>Log measure</Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-4">
            <div className="bg-card border border-border rounded-2xl shadow-elegant divide-y divide-border">
              {Object.values(profiles).map((p) => (
                <div key={p.id} className="w-full p-4 flex items-center justify-between gap-4 hover:bg-muted/40 transition-colors">
                  <button onClick={() => setDetailUser(p.id)} className="flex items-center gap-3 text-left flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-emerald/15 flex items-center justify-center text-emerald font-bold shrink-0">{(p.full_name ?? "?")[0]}</div>
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{p.full_name ?? "—"} {p.surname ?? ""}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.email}</div>
                    </div>
                  </button>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-sm text-right hidden sm:block">
                      <div>{p.bank_name ?? "—"}</div>
                      <div className="text-xs text-muted-foreground">{p.profile_completed ? "Profile complete" : "Incomplete"}</div>
                    </div>
                    <DeleteUserButton name={`${p.full_name ?? ""} ${p.surname ?? ""}`.trim() || p.email || "this user"} onConfirm={() => removeUser(p.id)} />
                  </div>
                </div>
              ))}
              {Object.keys(profiles).length === 0 && <div className="p-8 text-center text-muted-foreground">No clients yet.</div>}
            </div>
          </TabsContent>

          <TabsContent value="audit" className="mt-4">
            <div className="bg-card border border-border rounded-2xl shadow-elegant p-5">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h3 className="font-display font-semibold flex items-center gap-2"><ShieldAlert className="w-4 h-4 text-emerald" />Admin audit log</h3>
                {audit.length > 0 && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm" className="text-destructive"><Trash2 className="w-3.5 h-3.5 mr-1" />Clear all</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Clear all audit logs?</AlertDialogTitle>
                        <AlertDialogDescription>This permanently deletes every log entry. This cannot be undone.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={clearLogs}>Clear all</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-4">Real-time record of every approval, decline and document review — who did it and when.</p>
              {audit.length === 0 ? (
                <p className="text-sm text-muted-foreground">No actions recorded yet.</p>
              ) : (
                <div className="divide-y divide-border">
                  {audit.map((a) => (
                    <div key={a.id} className="py-3 flex items-start gap-3">
                      <Badge className={`${ACTION_COLOR[a.action] ?? "bg-muted text-muted-foreground border-border"} border capitalize shrink-0`}>{a.action.replace(/_/g, " ")}</Badge>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm">{a.details ?? "—"}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{a.admin_email ?? "Admin"} · {fmtDateTime(a.created_at)}</div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0" onClick={() => removeLog(a.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>


        {/* Decision modal */}
        <Dialog open={!!selectedLoan} onOpenChange={(o) => { if (!o) { setSelectedLoan(null); setNote(""); setDebicheck(""); } else if (selectedLoan) { setDebicheck(selectedLoan.debicheck_link ?? ""); } }}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Loan review</DialogTitle></DialogHeader>
            {selectedLoan && (
              <div className="space-y-4">
                <div className="bg-muted/40 rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
                  <Field label="Client" value={`${profiles[selectedLoan.user_id]?.full_name ?? "—"} ${profiles[selectedLoan.user_id]?.surname ?? ""}`} />
                  <div><div className="text-xs text-muted-foreground">Status</div><Badge className={`${STATUS_COLOR[selectedLoan.status]} border capitalize`}>{selectedLoan.status}</Badge></div>
                  <Field label="Principal" value={formatZAR(Number(selectedLoan.principal))} />
                  <Field label="Total repayment" value={formatZAR(Number(selectedLoan.total_repayment))} />
                  <Field label="Term" value={`${selectedLoan.term_days} days`} />
                  <Field label="Repayment date" value={fmtDate(selectedLoan.repayment_date)} />
                </div>

                <ClientDetails profile={profiles[selectedLoan.user_id]} docs={docs.filter((d) => d.user_id === selectedLoan.user_id)} loanDocs={docs.filter((d) => d.loan_application_id === selectedLoan.id)} openDoc={openDoc} />

                <div>
                  <label className="text-sm font-semibold flex items-center gap-1"><ExternalLink className="w-3.5 h-3.5" />DebiCheck mandate link</label>
                  <input value={debicheck} onChange={(e) => setDebicheck(e.target.value)} placeholder="https://debicheck.example/mandate/..." className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                  <p className="text-xs text-muted-foreground mt-1">Sent to the client in real-time when you save a decision.</p>
                </div>
                <div>
                  <label className="text-sm font-semibold flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" />Note / measure</label>
                  <Textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={selectedLoan.admin_notes ?? "Optional note or recovery measure for the client…"} />
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  <Button variant="outline" onClick={() => decide(selectedLoan, "unpaid")}>Mark unpaid</Button>
                  <Button variant="outline" onClick={() => decide(selectedLoan, "paid")} className="text-emerald">Mark paid</Button>
                  <Button variant="destructive" onClick={() => decide(selectedLoan, "declined")}><X className="w-4 h-4 mr-1" />Decline</Button>
                  <Button onClick={() => decide(selectedLoan, "approved")} className="bg-emerald text-emerald-foreground hover:bg-emerald/90"><Check className="w-4 h-4 mr-1" />Approve</Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Comprehensive client log modal */}
        <Dialog open={!!detailUser} onOpenChange={(o) => { if (!o) setDetailUser(null); }}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Client file & loan history</DialogTitle></DialogHeader>
            {detailUser && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald/15 flex items-center justify-center text-emerald font-bold text-lg">{(profiles[detailUser]?.full_name ?? "?")[0]}</div>
                  <div>
                    <div className="font-display text-lg font-bold">{profiles[detailUser]?.full_name ?? "—"} {profiles[detailUser]?.surname ?? ""}</div>
                    <div className="text-xs text-muted-foreground">{profiles[detailUser]?.email}</div>
                  </div>
                </div>

                <ClientDetails profile={profiles[detailUser]} docs={docs.filter((d) => d.user_id === detailUser)} loanDocs={[]} openDoc={openDoc} />

                <div>
                  <h4 className="font-semibold text-sm flex items-center gap-1 mb-2"><Wallet className="w-3.5 h-3.5" />Loan history</h4>
                  <div className="divide-y divide-border border border-border rounded-xl overflow-hidden">
                    {loans.filter((l) => l.user_id === detailUser).map((l) => (
                      <div key={l.id} className="p-3 text-sm flex items-center justify-between gap-3">
                        <div>
                          <div className="font-semibold">{formatZAR(Number(l.principal))} <span className="text-muted-foreground font-normal">→ repay {formatZAR(Number(l.total_repayment))}</span></div>
                          <div className="text-xs text-muted-foreground">Applied {fmtDateTime(l.created_at)}{l.decided_at ? ` · decided ${fmtDate(l.decided_at)}` : ""}</div>
                          {l.admin_notes && <div className="text-xs mt-1">📝 {l.admin_notes}</div>}
                        </div>
                        <Badge className={`${STATUS_COLOR[l.status]} border capitalize shrink-0`}>{l.status}</Badge>
                      </div>
                    ))}
                    {loans.filter((l) => l.user_id === detailUser).length === 0 && <div className="p-3 text-sm text-muted-foreground">No loans yet.</div>}
                  </div>
                </div>

                <div className="flex justify-end pt-2 border-t border-border">
                  <DeleteUserButton
                    name={`${profiles[detailUser]?.full_name ?? ""} ${profiles[detailUser]?.surname ?? ""}`.trim() || profiles[detailUser]?.email || "this user"}
                    label="Delete this user"
                    onConfirm={() => removeUser(detailUser)}
                  />
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div><div className="text-xs text-muted-foreground">{label}</div><div className="font-semibold break-words">{value || "—"}</div></div>;
}

function DeleteUserButton({ name, onConfirm, label }: { name: string; onConfirm: () => void; label?: string }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {label ? (
          <Button variant="destructive" size="sm"><Trash2 className="w-3.5 h-3.5 mr-1" />{label}</Button>
        ) : (
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes the user's account along with all their loans, documents, notifications and logs. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Section({ icon: Icon, title, children }: { icon: typeof User; title: string; children: ReactNode }) {
  return (
    <div className="border border-border rounded-xl p-4">
      <h4 className="font-semibold text-sm flex items-center gap-1.5 mb-3"><Icon className="w-4 h-4 text-emerald" />{title}</h4>
      <div className="grid grid-cols-2 gap-3 text-sm">{children}</div>
    </div>
  );
}

function ClientDetails({ profile, docs, loanDocs, openDoc }: { profile?: Profile; docs: Doc[]; loanDocs: Doc[]; openDoc: (p: string, doc?: Doc) => void }) {
  if (!profile) return <p className="text-sm text-muted-foreground">No profile information on file.</p>;
  const showDocs = loanDocs.length > 0 ? loanDocs : docs;
  return (
    <div className="space-y-3">
      <Section icon={User} title="Personal & identity">
        <Field label="Full name" value={`${profile.full_name ?? ""} ${profile.surname ?? ""}`.trim()} />
        <Field label="SA ID number" value={profile.sa_id_number ?? ""} />
        <Field label="Email" value={profile.email ?? ""} />
        <Field label="Marital status" value={profile.marital_status ?? ""} />
        <Field label="Spouse consent" value={profile.spouse_consent ? "Yes" : "No"} />
        <Field label="Address" value={[profile.street, profile.suburb, profile.city, profile.postal_code].filter(Boolean).join(", ")} />
      </Section>
      <Section icon={Briefcase} title="Employment & income">
        <Field label="Employment status" value={profile.employment_status ?? ""} />
        <Field label="Employer" value={profile.employer_name ?? ""} />
        <Field label="Gross salary" value={profile.gross_salary != null ? formatZAR(Number(profile.gross_salary)) : ""} />
        <Field label="Net salary" value={profile.net_salary != null ? formatZAR(Number(profile.net_salary)) : ""} />
        <Field label="Next pay date" value={fmtDate(profile.next_pay_date)} />
      </Section>
      <Section icon={Landmark} title="Banking & secure verification">
        <Field label="Bank" value={profile.bank_name ?? ""} />
        <Field label="Account number" value={profile.account_number ?? ""} />
        <Field label="Account type" value={profile.account_type ?? ""} />
        <Field label="Profile status" value={profile.profile_completed ? "Verified / complete" : "Incomplete"} />
      </Section>
      <div className="border border-border rounded-xl p-4">
        <h4 className="font-semibold text-sm flex items-center gap-1.5 mb-3"><FileText className="w-4 h-4 text-emerald" />Uploaded documents</h4>
        <div className="flex flex-wrap gap-2">
          {showDocs.map((d) => (
            <Button key={d.id} variant="outline" size="sm" onClick={() => openDoc(d.storage_path, d)}>
              {d.doc_type}{d.file_name ? ` · ${d.file_name}` : ""} <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          ))}
          {showDocs.length === 0 && <span className="text-xs text-muted-foreground">No documents uploaded</span>}
        </div>
      </div>
    </div>
  );
}

function RepaymentLog({ title, tone, icon: Icon, loans, profiles, onSelect }: { title: string; tone: "emerald" | "orange"; icon: typeof CheckCircle2; loans: Loan[]; profiles: Record<string, Profile>; onSelect: (l: Loan) => void }) {
  const color = tone === "emerald" ? "text-emerald" : "text-orange-500";
  const total = loans.reduce((s, l) => s + Number(l.total_repayment), 0);
  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold flex items-center gap-2"><Icon className={`w-4 h-4 ${color}`} />{title} ({loans.length})</h3>
        <Badge variant="outline" className="text-emerald border-emerald/40">Live</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">Total: <span className="font-semibold">{formatZAR(total)}</span> — click a row for the full client log.</p>
      <div className="divide-y divide-border max-h-72 overflow-y-auto">
        {loans.length === 0 && <p className="text-sm text-muted-foreground py-3">Nothing here yet.</p>}
        {loans.map((l) => (
          <button key={l.id} onClick={() => onSelect(l)} className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-muted/40 transition-colors px-1 rounded">
            <div>
              <div className="font-medium text-sm">{profiles[l.user_id]?.full_name ?? "—"} {profiles[l.user_id]?.surname ?? ""}</div>
              <div className="text-xs text-muted-foreground">{tone === "emerald" ? `Paid ${fmtDate(l.paid_at ?? l.decided_at)}` : `Due ${fmtDate(l.repayment_date)}`}</div>
            </div>
            <div className={`font-semibold text-sm ${color}`}>{formatZAR(Number(l.total_repayment))}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Legendish({ color, label, desc }: { color: string; label: string; desc: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="w-3 h-3 rounded-sm mt-1 shrink-0" style={{ background: color }} />
      <div>
        <div className="text-sm font-semibold">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}

function MoneyTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-border bg-card shadow-elegant p-3 text-sm">
      <div className="font-semibold mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ background: p.color }} />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-semibold ml-auto">{formatZAR(Number(p.value))}</span>
        </div>
      ))}
    </div>
  );
}

function pieColor(status: string): string {
  const map: Record<string, string> = {
    new: "#3b82f6", pending: "#f59e0b", approved: "#10b981",
    declined: "#ef4444", paid: "#22c55e", unpaid: "#f97316",
  };
  return map[status] ?? "#94a3b8";
}

function LoansTable({ loans, profiles, onSelect }: { loans: Loan[]; profiles: Record<string, Profile>; onSelect: (l: Loan) => void }) {
  if (loans.length === 0) return <div className="bg-card border border-border rounded-2xl p-10 text-center text-muted-foreground"><Users className="w-10 h-10 mx-auto" /><p className="mt-3">No loans here.</p></div>;
  return (
    <div className="bg-card border border-border rounded-2xl shadow-elegant overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr><th className="text-left p-3">Client</th><th className="text-left p-3">Amount</th><th className="text-left p-3">Total due</th><th className="text-left p-3">Submitted</th><th className="text-left p-3">Status</th><th></th></tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <motion.tr key={l.id} layout className="border-t border-border hover:bg-muted/30">
                <td className="p-3">{profiles[l.user_id]?.full_name ?? "—"} {profiles[l.user_id]?.surname ?? ""}</td>
                <td className="p-3 font-semibold">{formatZAR(Number(l.principal))}</td>
                <td className="p-3">{formatZAR(Number(l.total_repayment))}</td>
                <td className="p-3 text-muted-foreground">{new Date(l.created_at).toLocaleDateString("en-ZA")}</td>
                <td className="p-3"><Badge className={`${STATUS_COLOR[l.status]} border capitalize`}>{l.status}</Badge></td>
                <td className="p-3 text-right"><Button size="sm" variant="ghost" onClick={() => onSelect(l)}>Review</Button></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import bgOffice from "@/assets/bg-office.jpg";


export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Login or Register — Staff Credit" },
      { name: "description", content: "Login or create your free Staff Credit account in seconds." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => {
        if (data.session) navigate({ to: "/dashboard" });
      })
      .catch((error) => {
        console.error("Session check failed:", error);
        // Silently fail - user can still login
      });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({ to: "/dashboard" });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/dashboard` },
        });
        if (error) throw error;
        toast.success("Account created — you can sign in now.");
        setMode("login");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-stretch">
      <div className="hidden lg:flex flex-1 relative">
        <img src={bgOffice} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-brand opacity-90" />
        <div className="relative p-12 flex flex-col justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-emerald flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-emerald-foreground" /></div>
            <span className="font-display text-xl font-bold">Staff <span className="text-emerald">Credit</span></span>
          </div>
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight">Cash when you need it.<br /><span className="text-emerald">Repay on payday.</span></h2>
            <p className="text-white/80 mt-4 max-w-md">South Africa's premium payday loan platform. Apply in under 3 minutes.</p>
          </div>
          <div className="text-white/60 text-xs">© {new Date().getFullYear()} Staff Credit</div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-background">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <h1 className="font-display text-3xl font-bold">{mode === "login" ? "Welcome back" : "Create account"}</h1>
              <p className="text-muted-foreground mt-2 text-sm">{mode === "login" ? "Sign in to access your dashboard and apply." : "Free, takes 30 seconds. Profile completion comes next."}</p>

              <div className="mt-6" />


              <form onSubmit={submit} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" /></div>
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9" /></div>
                </div>
                <Button type="submit" disabled={loading} className="w-full bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-11">
                  {mode === "login" ? "Sign in" : "Create account"} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground mt-6">
                {mode === "login" ? "New here?" : "Already have an account?"}{" "}
                <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-emerald font-medium hover:underline">
                  {mode === "login" ? "Create one" : "Sign in"}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

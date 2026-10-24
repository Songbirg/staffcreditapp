import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { UserPlus, FileCheck, Calculator, CreditCard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxSection } from "@/components/ParallaxSection";
import bgOffice from "@/assets/bg-office.jpg";
import bgAbstract from "@/assets/bg-abstract.jpg";

const STEPS = [
  { icon: UserPlus, title: "Register once", desc: "Create your free Staff Credit account in under a minute. Email + password is all we need to start." },
  { icon: FileCheck, title: "Complete your profile", desc: "Add your ID number, employment, salary and banking details. You only do this once — for every future loan, it's auto-filled." },
  { icon: Calculator, title: "Calculate and apply", desc: "Use our live slider to pick your loan amount and term. See the exact repayment instantly. Submit your application with payslip & bank statement." },
  { icon: CreditCard, title: "Get paid, repay on payday", desc: "Approved applications are paid the same day. The DebiCheck debit runs on your nominated payday — no manual transfers." },
];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Staff Credit" },
      { name: "description", content: "Four simple steps: register, complete your profile, apply, get paid. Repay automatically on payday." },
      { property: "og:title", content: "How Staff Credit works" },
      { property: "og:description", content: "Same-day payday loans in 4 simple steps." },
    ],
  }),
  component: HowPage,
});

function HowPage() {
  return (
    <>
      <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.94), oklch(0.28 0.12 258 / 0.88))" className="pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">How it works</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">From application to payout in four steps.</h1>
          <p className="text-white/80 mt-5 text-lg">No paperwork. No queues. Built for mobile-first South Africa.</p>
        </div>
      </ParallaxSection>

      <ParallaxSection bgImage={bgAbstract} overlay="linear-gradient(180deg, oklch(0.99 0.005 250 / 0.95), oklch(0.99 0.005 250 / 0.9))" className="py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="relative">
            <div className="hidden md:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-emerald via-primary to-emerald opacity-30" />
            <div className="space-y-12">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="flex gap-6"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl gradient-brand flex items-center justify-center shadow-glow">
                      <s.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-6 flex-1 shadow-elegant">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-display text-3xl font-bold text-gradient-brand">0{i + 1}</span>
                      <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="text-center mt-14">
            <Link to="/apply">
              <Button size="lg" className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-8">
                Start now <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}

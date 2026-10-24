import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxSection } from "@/components/ParallaxSection";
import { EnquiryModal } from "@/components/EnquiryModal";
import bgMoney from "@/assets/bg-money.jpg";
import bgAbstract from "@/assets/bg-abstract.jpg";

const SERVICES = [
  { icon: Zap, title: "Same-day Payday Loan", desc: "Borrow R100 – R1 000 with instant calculator, transparent fees, repay on the last day of the month — same day payout." },
];


export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Staff Credit" },
      { name: "description", content: "Payday loans, repayment arrangements, account top-ups and DebiCheck authorisation — all built for South African workers." },
      { property: "og:title", content: "Services — Staff Credit" },
      { property: "og:description", content: "Everything you need to manage short-term credit responsibly." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [enq, setEnq] = useState<string | null>(null);
  return (
    <>
      <ParallaxSection bgImage={bgMoney} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.85))" className="pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Services</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">Everything you need around payday.</h1>
          <p className="text-white/80 mt-5 text-lg">From instant payday loans to repayment arrangements, we've built a complete short-term credit toolkit.</p>
        </div>
      </ParallaxSection>

      <ParallaxSection bgImage={bgAbstract} overlay="linear-gradient(180deg, oklch(0.99 0.005 250 / 0.96), oklch(0.99 0.005 250 / 0.92))" className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-5 max-w-xl mx-auto">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative bg-card border border-border rounded-2xl p-8 shadow-elegant hover:shadow-glow hover:-translate-y-1 transition-all overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-emerald/10 group-hover:bg-emerald/20 transition-colors" />
                <div className="relative w-14 h-14 rounded-xl gradient-brand flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-semibold text-2xl mb-2 relative">{s.title}</h3>
                <p className="text-base text-muted-foreground mb-4 relative">{s.desc}</p>
                <Button size="sm" variant="ghost" className="px-0 hover:bg-transparent text-emerald hover:text-emerald/80 relative" onClick={() => setEnq(s.title)}>
                  Enquire on WhatsApp <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/apply"><Button size="lg" className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-6">Apply for a loan <ArrowRight className="w-4 h-4 ml-1.5" /></Button></Link>
          </div>
        </div>
      </ParallaxSection>

      <EnquiryModal open={enq !== null} onOpenChange={(o) => !o && setEnq(null)} defaultService={enq ?? undefined} />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TrendingUp, Shield, Sparkles, Heart, Clock, Lock, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxSection } from "@/components/ParallaxSection";
import bgMoney from "@/assets/bg-money.jpg";
import bgOffice from "@/assets/bg-office.jpg";

const REASONS = [
  { icon: Clock, title: "Same-day payout", desc: "Approved loans hit your account within hours." },
  { icon: Lock, title: "Bank-grade security", desc: "TLS, encryption at rest, and DebiCheck for every debit." },
  { icon: Shield, title: "NCR-aligned pricing", desc: "Capped fees, flat 25% interest, no surprises." },
  { icon: Heart, title: "We say no responsibly", desc: "If you can't comfortably afford it, we won't approve it." },
  { icon: Users, title: "Real human support", desc: "Chat to a person on WhatsApp within minutes." },
  { icon: Award, title: "Built around your payday", desc: "Repayments sync with your salary date — never before." },
  { icon: TrendingUp, title: "Transparent dashboard", desc: "Track every application, every fee, every repayment." },
  { icon: Sparkles, title: "Premium experience", desc: "A fintech you'd be proud to recommend." },
];

const STATS = [
  { v: "15 min", l: "Average approval time" },
  { v: "4.9 / 5", l: "Customer satisfaction" },
  { v: "10 000+", l: "Loans funded" },
  { v: "100%", l: "Transparent pricing" },
];

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Staff Credit — A premium payday lender" },
      { name: "description", content: "Same-day payouts, NCR-aligned pricing, real human support, and a transparent dashboard. See why thousands choose Staff Credit." },
      { property: "og:title", content: "Why Staff Credit" },
      { property: "og:description", content: "A premium payday lender built for South Africans." },
    ],
  }),
  component: WhyPage,
});

function WhyPage() {
  return (
    <>
      <ParallaxSection bgImage={bgMoney} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.85))" className="pt-32 pb-24 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Why us</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">A short-term lender you can actually trust.</h1>
          <p className="text-white/80 mt-5 text-lg">Eight reasons working South Africans pick Staff Credit over the alternatives.</p>
        </div>
      </ParallaxSection>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-elegant hover:shadow-glow hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <r.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-semibold mb-1">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <ParallaxSection bgImage={bgOffice} overlay="linear-gradient(180deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.92))" className="py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-emerald">{s.v}</div>
                <div className="text-sm text-white/70 mt-1">{s.l}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/apply">
              <Button size="lg" className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-8">
                Apply now <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}

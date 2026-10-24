import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Heart, Sparkles } from "lucide-react";
import { ParallaxSection } from "@/components/ParallaxSection";
import bgHandshake from "@/assets/bg-handshake.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Staff Credit" },
      { name: "description", content: "Staff Credit is a South African micro-lender on a mission to bridge paydays without trapping people in long-term debt." },
      { property: "og:title", content: "About Staff Credit" },
      { property: "og:description", content: "A South African micro-lender built for working professionals." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <ParallaxSection bgImage={bgHandshake} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.85))" className="pt-32 pb-24 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">About us</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">A short-term lender that respects your long-term wellbeing.</h1>
          <p className="text-white/80 mt-6 text-lg leading-relaxed max-w-2xl">
            Staff Credit was founded in Johannesburg with a simple belief: a payday loan should solve a problem,
            not create a bigger one. We cap loans at R1 000, terms at 30 days, and we never offer rollovers.
            Our pricing is transparent and our process is built around your salary cycle.
          </p>
        </div>
      </ParallaxSection>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center max-w-6xl">
          <motion.img initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} src={hero3} alt="" className="rounded-3xl shadow-elegant" loading="lazy" />
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Our story</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Too many South Africans get trapped in cycles of unsecured debt. We built Staff Credit as the
              opposite — a lender that exists to solve a single, narrow problem: bridging the gap between
              the moment you need cash and your next payday.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              We're transparent about everything: our maximum loan size, our flat interest rate, our fees, and
              the way DebiCheck works. We will never approve a loan we don't believe you can comfortably repay.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 gradient-brand text-white">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-6 max-w-5xl">
          {[
            { icon: Target, title: "Our mission", body: "Help working South Africans handle short-term cash needs without compromising their long-term financial health." },
            { icon: Heart, title: "Our values", body: "Transparency, respect for the client, and strict alignment with NCR principles. We will say no when no is the right answer." },
            { icon: Sparkles, title: "Our promise", body: "No hidden fees, no rolling debt, no aggressive collections. A premium experience from application to payoff." },
          ].map((v) => (
            <div key={v.title} className="glass rounded-2xl p-6">
              <v.icon className="w-8 h-8 text-emerald mb-3" />
              <h3 className="font-display font-semibold text-lg">{v.title}</h3>
              <p className="text-white/80 text-sm mt-2 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

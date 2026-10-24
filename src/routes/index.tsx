import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Clock, Heart, Star, TrendingUp, Lock, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxSection } from "@/components/ParallaxSection";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import bgCity from "@/assets/bg-city.jpg";
import bgMoney from "@/assets/bg-money.jpg";
import bgAbstract from "@/assets/bg-abstract.jpg";

const SLIDES = [
  { img: hero1, eyebrow: "A real person, every time", title: "Talk to someone who cares.", subtitle: "Our Staff Credit team is on the line ready to help you bridge to payday." },
  { img: hero2, eyebrow: "For working South Africans", title: "Built around your payday.", subtitle: "Professional, trusted short-term credit that respects your time and your salary." },
  { img: hero3, eyebrow: "Trusted. Transparent. Secure.", title: "Staff Credit.", subtitle: "Borrow up to R1 000 and repay on your next payday — 100% online." },
];

const FEATURES = [
  { icon: Zap, title: "Instant calculator", desc: "See your exact repayment before you apply — no surprises." },
  { icon: Lock, title: "Bank-grade security", desc: "DebiCheck-aligned and protected by enterprise encryption." },
  { icon: Clock, title: "Approved in minutes", desc: "Automated credit checks process most applications within 15 minutes." },
  { icon: Smartphone, title: "Mobile-first", desc: "Apply from any device. Documents upload straight from your phone." },
];

const TESTIMONIALS = [
  { name: "Thandi M.", role: "Teacher · Pretoria", body: "Staff Credit got me through the month. The application took 2 minutes and the money was in my account by lunchtime." },
  { name: "Sipho D.", role: "Driver · Johannesburg", body: "Transparent fees, no hidden charges. I knew exactly what I'd pay back." },
  { name: "Nadia P.", role: "Nurse · Cape Town", body: "The dashboard makes it so easy to track everything. Highly recommend." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Staff Credit — South African Payday Loans, Approved Fast" },
      { name: "description", content: "Apply for a R100–R1000 payday loan online. Same-day payout, fixed 25% interest, repay on payday. Trusted by working South Africans." },
      { property: "og:title", content: "Staff Credit — Payday Loans for Working South Africans" },
      { property: "og:description", content: "Borrow up to R1 000 and repay on payday. Apply online in minutes." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 30 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setCurrent(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    const timer = setInterval(() => embla.scrollNext(), 6000);
    return () => { clearInterval(timer); embla.off("select", onSelect); };
  }, [embla]);

  return (
    <>
      {/* HERO CAROUSEL */}
      <section className="relative h-screen min-h-[640px] overflow-hidden">
        <div className="absolute inset-0" ref={emblaRef}>
          <div className="flex h-full">
            {SLIDES.map((s, i) => (
              <div key={i} className="relative flex-[0_0_100%] h-full">
                <img src={s.img} alt="" className="absolute inset-0 w-full h-full object-cover scale-105 animate-float-slow" width={1920} height={1080} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 via-transparent to-transparent" />
                <div className="relative container mx-auto px-4 md:px-6 h-full flex flex-col justify-center max-w-4xl">
                  <motion.span
                    key={`${i}-eyebrow-${current}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: current === i ? 1 : 0, y: current === i ? 0 : 20 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-emerald/20 border border-emerald/40 text-emerald text-xs font-medium uppercase tracking-wider"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                    {s.eyebrow}
                  </motion.span>
                  <motion.h1
                    key={`${i}-title-${current}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: current === i ? 1 : 0, y: current === i ? 0 : 30 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mt-4 leading-[1.05]"
                  >
                    {s.title}
                  </motion.h1>
                  <motion.p
                    key={`${i}-sub-${current}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: current === i ? 1 : 0, y: current === i ? 0 : 30 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    className="text-lg md:text-xl text-white/80 mt-5 max-w-2xl"
                  >
                    {s.subtitle}
                  </motion.p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-24 md:bottom-28 left-0 right-0 z-10">
          <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex flex-wrap gap-3">
              <Link to="/apply">
                <Button size="lg" className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow text-base h-12 px-6">
                  Apply now <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white backdrop-blur-md text-base h-12 px-6">
                  How it works
                </Button>
              </Link>
            </div>
            <div className="flex gap-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => embla?.scrollTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${current === i ? "w-10 bg-emerald" : "w-5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <ParallaxSection bgImage={bgAbstract} overlay="linear-gradient(180deg, oklch(1 0 0 / 0.95), oklch(1 0 0 / 0.9))" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Why Staff Credit</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">A fintech experience, built for SA</h2>
            <p className="text-muted-foreground mt-4">Premium technology, transparent pricing, and a team that genuinely cares about your financial wellbeing.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card border border-border rounded-2xl p-6 shadow-elegant hover:shadow-glow transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* COMPANY INTRO */}
      <ParallaxSection bgImage={bgCity} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.85))" className="py-24 text-white">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Who we are</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">Short-term credit that respects your time and your salary.</h2>
            <p className="text-white/80 mt-5 leading-relaxed">
              Staff Credit is a South African micro-lender built for working professionals.
              We exist to bridge the gap between paydays without trapping you in long-term debt.
              Our maximum loan is R1 000, our maximum term is one month, and our pricing aligns with NCR principles —
              no hidden fees, no rolling debt.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { v: "R1 000", l: "Max loan" },
                { v: "25%", l: "Flat interest" },
                { v: "≤ 30 days", l: "Term" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-xl p-4 text-center">
                  <div className="font-display text-2xl md:text-3xl font-bold text-emerald">{s.v}</div>
                  <div className="text-xs text-white/70 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-emerald hover:gap-3 transition-all font-medium">
              Read our story <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
            <div className="absolute -inset-4 bg-emerald/20 rounded-3xl blur-2xl" />
            <img src={hero3} alt="" className="relative rounded-3xl shadow-elegant" width={800} height={600} loading="lazy" />
          </motion.div>
        </div>
      </ParallaxSection>

      {/* TESTIMONIALS */}
      <ParallaxSection bgImage={bgMoney} overlay="linear-gradient(180deg, oklch(0.99 0.005 250 / 0.95), oklch(0.99 0.005 250 / 0.9))" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Trusted by thousands</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">Real stories, real results</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-elegant hover:-translate-y-1 transition-transform"
              >
                <div className="flex text-emerald mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-foreground/90 italic leading-relaxed">"{t.body}"</p>
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* CTA */}
      <section className="py-20 gradient-brand text-white relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-emerald/30 blur-3xl animate-pulse-soft" />
        <div className="container mx-auto px-4 md:px-6 relative text-center max-w-2xl">
          <ShieldCheck className="w-12 h-12 text-emerald mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl font-bold">Ready to bridge to payday?</h2>
          <p className="text-white/80 mt-4 text-lg">Apply in under 3 minutes. Get paid the same day.</p>
          <Link to="/apply">
            <Button size="lg" className="mt-8 bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-8 text-base">
              Start my application <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

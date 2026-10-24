import { createFileRoute, Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ParallaxSection } from "@/components/ParallaxSection";
import { Button } from "@/components/ui/button";
import bgAbstract from "@/assets/bg-abstract.jpg";
import bgCity from "@/assets/bg-city.jpg";

const FAQS = [
  { q: "How much can I borrow?", a: "Between R100 and R1 000 per loan. The combined total of all your active loans in a calendar month is capped at R1 000." },
  { q: "What is the interest rate?", a: "A flat 25% on the principal, plus a small initiation fee (capped at R165) and a monthly service fee of R60. You see the exact total before you apply." },
  { q: "How long do I have to repay?", a: "Up to 30 days, with the debit running on your next payday. Staff Credit is a payday loan — repayment must happen in the same month you borrow." },
  { q: "Can I apply more than once a month?", a: "Yes — as long as the combined principal across the month stays within the R1 000 cap." },
  { q: "What documents do I need?", a: "Your SA ID, your 3 most recent bank statements, and your latest payslip. You can upload them straight from your phone." },
  { q: "How long does approval take?", a: "Most applications are processed within 15 minutes during business hours. You'll get a real-time status update on your dashboard." },
  { q: "What if I can't pay on payday?", a: "Contact us before the due date. We'll work out a repayment arrangement — we don't believe in trapping clients in long-term debt." },
  { q: "Is my data secure?", a: "Absolutely. We use bank-grade encryption and row-level security on every record. Your documents are stored privately and only viewable by you and authorised admins." },
  { q: "What is DebiCheck?", a: "DebiCheck is a regulator-aligned debit-order system where you electronically pre-authorise each debit. It protects you against unauthorised debits." },
  { q: "Will applying affect my credit score?", a: "We perform an automated affordability check. Approval and a clean repayment history can have a positive impact." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Staff Credit" },
      { name: "description", content: "Answers to the most common questions about Staff Credit payday loans: limits, interest, repayment, documents and security." },
      { property: "og:title", content: "FAQ — Staff Credit" },
      { property: "og:description", content: "Everything you need to know about Staff Credit payday loans." },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <>
      <ParallaxSection bgImage={bgCity} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.92), oklch(0.28 0.12 258 / 0.85))" className="pt-32 pb-24 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">Quick answers, no jargon.</h1>
          <p className="text-white/80 mt-5 text-lg">Can't find what you need? WhatsApp us, we'll respond in minutes.</p>
        </div>
      </ParallaxSection>

      <ParallaxSection bgImage={bgAbstract} overlay="linear-gradient(180deg, oklch(0.99 0.005 250 / 0.96), oklch(0.99 0.005 250 / 0.92))" className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="bg-card border border-border rounded-2xl px-6 shadow-elegant">
                <AccordionTrigger className="text-left font-display font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="text-center mt-12">
            <Link to="/contact"><Button size="lg" className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow h-12 px-8">Still have questions?</Button></Link>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ParallaxSection } from "@/components/ParallaxSection";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import bgHandshake from "@/assets/bg-handshake.jpg";
import bgAbstract from "@/assets/bg-abstract.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Staff Credit" },
      { name: "description", content: "WhatsApp, email, or send us a message. We respond fast — built for working South Africans." },
      { property: "og:title", content: "Contact — Staff Credit" },
      { property: "og:description", content: "Get in touch with the Staff Credit team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState(""); const [contact, setContact] = useState(""); const [msg, setMsg] = useState("");
  const send = () => {
    const text = `Hi Staff Credit! 👋\n\nName: ${name}\nContact: ${contact}\n\n${msg}`;
    window.open(whatsappLink(text), "_blank");
  };
  return (
    <>
      <ParallaxSection bgImage={bgHandshake} overlay="linear-gradient(135deg, oklch(0.18 0.08 260 / 0.9), oklch(0.28 0.12 258 / 0.85))" className="pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <span className="text-emerald font-semibold text-sm uppercase tracking-wider">Contact</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-3">Let's talk.</h1>
          <p className="text-white/80 mt-5 text-lg">We're a real team, here to help. Fastest channel is WhatsApp.</p>
        </div>
      </ParallaxSection>

      <ParallaxSection bgImage={bgAbstract} overlay="linear-gradient(180deg, oklch(0.99 0.005 250 / 0.95), oklch(0.99 0.005 250 / 0.9))" className="py-20">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 max-w-5xl">
          <div className="space-y-5">
            <a href={whatsappLink("Hi Staff Credit!")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5 shadow-elegant hover:shadow-glow transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <div>
                <div className="font-display font-semibold">WhatsApp</div>
                <div className="text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</div>
                <div className="text-xs text-emerald mt-1">Online now · usually replies in minutes</div>
              </div>
            </a>
            <div className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5 shadow-elegant">
              <div className="w-12 h-12 rounded-xl bg-emerald/15 flex items-center justify-center"><Phone className="w-6 h-6 text-emerald" /></div>
              <div>
                <div className="font-display font-semibold">Phone</div>
                <div className="text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</div>
                <div className="text-xs text-muted-foreground mt-1">Mon – Sat · 8:00 – 18:00</div>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5 shadow-elegant">
              <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center"><Mail className="w-6 h-6 text-primary" /></div>
              <div>
                <div className="font-display font-semibold">Email</div>
                <div className="text-sm text-muted-foreground"><a href="mailto:applications@staffcredit.co.za" className="hover:text-emerald">applications@staffcredit.co.za</a></div>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5 shadow-elegant">
              <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center"><MapPin className="w-6 h-6 text-primary" /></div>
              <div>
                <div className="font-display font-semibold">Head office</div>
                <div className="text-sm text-muted-foreground">Sandton, Johannesburg, South Africa</div>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-elegant">
            <h3 className="font-display text-xl font-semibold mb-4">Send a message</h3>
            <div className="space-y-3">
              <div><Label htmlFor="c-name">Name</Label><Input id="c-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div><Label htmlFor="c-con">Phone / Email</Label><Input id="c-con" value={contact} onChange={(e) => setContact(e.target.value)} /></div>
              <div><Label htmlFor="c-msg">Message</Label><Textarea id="c-msg" rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
              <Button onClick={send} disabled={!name || !msg} className="w-full bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                <Send className="w-4 h-4 mr-1.5" /> Send via WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}

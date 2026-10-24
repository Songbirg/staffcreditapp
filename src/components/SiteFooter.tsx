import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, MessageCircle } from "lucide-react";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import logoAsset from "@/assets/staff-credit-logo.png.asset.json";

const TIKTOK_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.65a8.16 8.16 0 0 0 4.77 1.52V6.69h-1.84Z"/>
  </svg>
);

const SOCIAL = [
  { href: "https://facebook.com", label: "Facebook", icon: <Facebook className="w-4 h-4" /> },
  { href: "https://instagram.com", label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
  { href: "https://twitter.com", label: "X / Twitter", icon: <Twitter className="w-4 h-4" /> },
  { href: "https://linkedin.com", label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
  { href: "https://tiktok.com", label: "TikTok", icon: TIKTOK_ICON },
  { href: "https://youtube.com", label: "YouTube", icon: <Youtube className="w-4 h-4" /> },
  { href: whatsappLink("Hi Staff Credit!"), label: "WhatsApp", icon: <MessageCircle className="w-4 h-4" /> },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-navy-deep text-white pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 gradient-brand opacity-90" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.68_0.18_158/0.25),transparent_50%)]" aria-hidden />
      <div className="container relative mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-4">
            <img
              src={logoAsset.url}
              alt="Staff Credit"
              className="h-14 md:h-16 w-auto drop-shadow-lg"
            />
          </Link>
          <p className="text-white/70 max-w-md leading-relaxed text-sm">
            South Africa's premium payday loan platform. Apply in minutes, get paid on the same day, repay on payday.
            Registered credit principles, transparent fees, no surprises.
          </p>
          <div className="flex gap-2 mt-5">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald hover:text-emerald-foreground flex items-center justify-center transition-all hover:scale-110 hover:rotate-6"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Quick links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/services" className="hover:text-emerald transition-colors">Services</Link></li>
            <li><Link to="/how-it-works" className="hover:text-emerald transition-colors">How it works</Link></li>
            <li><Link to="/why-us" className="hover:text-emerald transition-colors">Why us</Link></li>
            <li><Link to="/apply" className="hover:text-emerald transition-colors">Apply now</Link></li>
            <li><Link to="/faq" className="hover:text-emerald transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-emerald transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>WhatsApp: <a href={whatsappLink("Hi!")} className="hover:text-emerald">{WHATSAPP_DISPLAY}</a></li>
            <li>Email: <a href="mailto:applications@staffcredit.co.za" className="hover:text-emerald">applications@staffcredit.co.za</a></li>
            <li>Mon – Sat · 8:00 – 18:00</li>
          </ul>
        </div>
      </div>
      <div className="container relative mx-auto px-4 md:px-6 mt-12 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-wrap gap-3 justify-between">
        <span>© {new Date().getFullYear()} Staff Credit. All rights reserved.</span>
        <span>Operates under the principles of the National Credit Act.</span>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { EnquiryModal } from "./EnquiryModal";
import logoAsset from "@/assets/staff-credit-logo.png.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/why-us", label: "Why us" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => setUser(data.session?.user ?? null))
      .catch((error) => {
        console.error("SiteHeader session check failed:", error);
        setUser(null); // Fail gracefully
      });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  // Always show a solid backdrop so text stays legible over any background.
  const headerClasses = scrolled
    ? "bg-background/95 backdrop-blur-xl shadow-md border-b border-border"
    : "bg-background/85 backdrop-blur-md border-b border-border/40";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerClasses}`}
      >
        <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src={logoAsset.url}
              alt="Staff Credit"
              className="h-10 md:h-12 w-auto group-hover:scale-105 transition-transform"
              width={160}
              height={48}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-3 py-2 text-sm font-medium rounded-md text-foreground hover:text-emerald transition-colors"
                activeProps={{ className: "text-emerald" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEnquiryOpen(true)}
              className="hidden md:inline-flex text-foreground"
            >
              Enquire
            </Button>
            {user ? (
              <Button
                size="sm"
                onClick={() => router.navigate({ to: "/dashboard" })}
                className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow"
              >
                Dashboard
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => router.navigate({ to: "/auth" })}
                className="bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow"
              >
                Login
              </Button>
            )}
            <button
              className="lg:hidden p-2 rounded-md text-foreground"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ${open ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-navy-deep/70 backdrop-blur-md transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-background shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="p-6 flex items-center justify-between border-b border-border">
            <img src={logoAsset.url} alt="Staff Credit" className="h-9 w-auto" />
            <button onClick={() => setOpen(false)} className="p-2" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-base font-medium hover:bg-muted transition-colors"
                activeProps={{ className: "bg-muted text-emerald" }}
              >
                {n.label}
              </Link>
            ))}
            <Button
              variant="outline"
              className="mt-3"
              onClick={() => {
                setOpen(false);
                setEnquiryOpen(true);
              }}
            >
              Enquire on WhatsApp
            </Button>
          </nav>
        </aside>
      </div>

      <EnquiryModal open={enquiryOpen} onOpenChange={setEnquiryOpen} />
    </>
  );
}

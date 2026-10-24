import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  const link = whatsappLink("Hi Staff Credit! I'd like to enquire about a payday loan.");
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-end gap-2">
      <div className="hidden md:flex flex-col bg-card text-card-foreground shadow-elegant border border-border rounded-2xl p-4 max-w-xs animate-slide-up">
        <div className="flex items-start justify-between mb-1">
          <span className="font-display font-semibold text-sm">Need help?</span>
          <button onClick={() => setShow(false)} className="text-muted-foreground hover:text-foreground" aria-label="Dismiss">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">Chat with our team on WhatsApp. We're online now.</p>
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle className="w-7 h-7 text-white relative" />
      </a>
    </div>
  );
}

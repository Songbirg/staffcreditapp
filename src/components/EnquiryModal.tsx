import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { whatsappLink } from "@/lib/whatsapp";
import { MessageCircle, ArrowRight, Check } from "lucide-react";

const SERVICES = [
  "Same-day Payday Loan",
];


interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
}

export function EnquiryModal({ open, onOpenChange, defaultService }: Props) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(defaultService ?? "");
  const [message, setMessage] = useState("");

  const reset = () => {
    setStep(1); setName(""); setContact(""); setService(defaultService ?? ""); setMessage("");
  };

  const send = () => {
    const text = `Hi Staff Credit! 👋\n\nI'd like to enquire about: *${service}*\n\nName: ${name}\nContact: ${contact}\n\nMessage:\n${message}`;
    window.open(whatsappLink(text), "_blank");
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) reset(); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-emerald/15 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-emerald" />
            </div>
            <div>
              <DialogTitle>Enquire via WhatsApp</DialogTitle>
              <DialogDescription>Step {step} of 3</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex gap-1 mt-2 mb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${s <= step ? "bg-emerald" : "bg-muted"}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <Label htmlFor="enq-name">Your name</Label>
              <Input id="enq-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Dlamini" />
            </div>
            <div>
              <Label htmlFor="enq-contact">Contact number</Label>
              <Input id="enq-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="082 123 4567" />
            </div>
            <Button onClick={() => setStep(2)} disabled={!name || !contact} className="w-full bg-emerald text-emerald-foreground hover:bg-emerald/90">
              Continue <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <Label>Which service?</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
                <SelectContent>
                  {SERVICES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
              <Button onClick={() => setStep(3)} disabled={!service} className="flex-1 bg-emerald text-emerald-foreground hover:bg-emerald/90">
                Continue
              </Button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <Label htmlFor="enq-msg">Your message</Label>
              <Textarea id="enq-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Tell us briefly what you need…" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
              <Button onClick={send} disabled={!message} className="flex-1 bg-emerald text-emerald-foreground hover:bg-emerald/90 shadow-glow">
                <Check className="w-4 h-4 mr-1" /> Send on WhatsApp
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

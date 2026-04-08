import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useBidModal } from "@/contexts/BidModalContext";

const SERVICES = ["Siding", "Roofing", "Gutters", "Windows", "Decks & Porches", "Screened Porches", "Privacy Fences"];

const UNIT_OPTIONS = [
  { value: "1-5", label: "1–5 homes" },
  { value: "6-20", label: "6–20 homes" },
  { value: "21-50", label: "21–50 homes" },
  { value: "50+", label: "50+ homes" },
];

const TIMELINE_OPTIONS = [
  { value: "asap", label: "ASAP — ready to start" },
  { value: "1-3mo", label: "1–3 months" },
  { value: "3-6mo", label: "3–6 months" },
  { value: "6mo+", label: "6+ months out" },
];

export function BidModal() {
  const { isOpen, close } = useBidModal();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [services, setServices] = useState<string[]>([]);

  const toggleService = (s: string) =>
    setServices((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const fd = new FormData(e.currentTarget);
    const body = {
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      company: fd.get("company"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      services,
      location: fd.get("location"),
      units: fd.get("units"),
      timeline: fd.get("timeline"),
      notes: fd.get("notes"),
    };
    try {
      const res = await fetch("/api/bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      close();
      setTimeout(() => {
        setStatus("idle");
        setServices([]);
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl w-[95vw] max-h-[92vh] overflow-y-auto p-0 [&>button]:text-white [&>button]:opacity-100 [&>button:hover]:text-gray-300">
        <div className="bg-[#253252] px-8 py-6 rounded-t-lg">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl font-black">Request a Bid</DialogTitle>
            <DialogDescription className="text-gray-300 mt-1">
              Tell us about your project and we'll get back to you within one business day.
            </DialogDescription>
          </DialogHeader>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center gap-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
            <h3 className="text-2xl font-bold text-[#253252]">Request Received!</h3>
            <p className="text-gray-500 max-w-sm">
              Thanks for reaching out. One of our team members will follow up with you within one business day.
            </p>
            <Button onClick={() => handleOpenChange(false)} className="mt-2 bg-[#253252] hover:bg-[#253252]/90 text-white">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">

            {/* Name row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="bid-firstName">First Name <span className="text-primary">*</span></Label>
                <Input id="bid-firstName" name="firstName" required placeholder="John" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bid-lastName">Last Name <span className="text-primary">*</span></Label>
                <Input id="bid-lastName" name="lastName" required placeholder="Smith" />
              </div>
            </div>

            {/* Company */}
            <div className="space-y-1.5">
              <Label htmlFor="bid-company">Company / Builder Name <span className="text-primary">*</span></Label>
              <Input id="bid-company" name="company" required placeholder="Smith Homes LLC" />
            </div>

            {/* Contact row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="bid-email">Email <span className="text-primary">*</span></Label>
                <Input id="bid-email" name="email" type="email" required placeholder="john@smithhomes.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bid-phone">Phone <span className="text-primary">*</span></Label>
                <Input id="bid-phone" name="phone" type="tel" required placeholder="(864) 555-0100" />
              </div>
            </div>

            {/* Services */}
            <div className="space-y-2">
              <Label>Services Needed <span className="text-primary">*</span></Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SERVICES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={`px-3 py-2 rounded-lg border text-sm font-medium text-left transition-all ${
                      services.includes(s)
                        ? "bg-[#253252] text-white border-[#253252]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-[#253252]/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Location + Units row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="bid-location">Project Location</Label>
                <Input id="bid-location" name="location" placeholder="City or ZIP code" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bid-units">Number of Homes / Units</Label>
                <Select name="units">
                  <SelectTrigger id="bid-units">
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIT_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-1.5">
              <Label htmlFor="bid-timeline">Estimated Start Timeline</Label>
              <Select name="timeline">
                <SelectTrigger id="bid-timeline">
                  <SelectValue placeholder="When do you need to start?" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="space-y-1.5">
              <Label htmlFor="bid-notes">Additional Notes <span className="text-gray-400 font-normal">(optional)</span></Label>
              <Textarea id="bid-notes" name="notes" placeholder="Any other details about the project..." className="min-h-[90px]" />
            </div>

            {status === "error" && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                Something went wrong. Please try again or call us at 864-351-3727.
              </p>
            )}

            <div className="flex gap-3 pt-1">
              <Button
                type="submit"
                disabled={status === "submitting" || services.length === 0}
                className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold h-12 text-base"
              >
                {status === "submitting" ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting…</>
                ) : "Submit Bid Request"}
              </Button>
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)} className="h-12 px-6">
                Cancel
              </Button>
            </div>
            <p className="text-xs text-gray-400 text-center">
              We respond within one business day. For urgent needs call{" "}
              <a href="tel:864-351-3727" className="underline">864-351-3727</a>.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

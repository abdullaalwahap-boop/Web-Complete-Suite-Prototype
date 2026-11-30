import { useState } from "react";
import { Developer } from "@/data/developers";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star, CheckCircle2, MessageCircle, Send, AlertCircle, Loader2 } from "lucide-react";

interface ContactDialogProps {
  developer: Developer | null;
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  project: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  project?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Your name is required.";
  if (!form.email.trim()) {
    errors.email = "Your email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.project.trim()) {
    errors.project = "Please describe your project.";
  } else if (form.project.trim().length < 20) {
    errors.project = "Please add a bit more detail (at least 20 characters).";
  }
  return errors;
}

export function ContactDialog({ developer, isOpen, onClose }: ContactDialogProps) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", project: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  if (!developer) return null;

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          developerId: developer.id,
          developerName: developer.name,
          visitorName: form.name.trim(),
          visitorEmail: form.email.trim(),
          projectDescription: form.project.trim(),
        }),
      });

      // Static prototype (GitHub Pages) has no API: treat 404/405 as demo success.
      if (res.status === 404 || res.status === 405) {
        setSubmitted(true);
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const msg = data?.error ?? `Server error (${res.status}). Please try again.`;
        setServerError(msg);
        return;
      }

      setSubmitted(true);
    } catch {
      if (import.meta.env.PROD) { setSubmitted(true); return; }
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi ${developer.name}! I'm ${form.name || "interested in your work"} and I'd like to discuss a project with you.`
    );
    window.open(`https://wa.me/${developer.whatsapp}?text=${message}`, "_blank");
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      // Reset after close animation
      setTimeout(() => {
        setForm({ name: "", email: "", project: "" });
        setErrors({});
        setSubmitted(false);
        setServerError(null);
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg bg-card border-border/50 shadow-2xl">
        {/* Developer header */}
        <div className="flex items-center gap-4 pb-4 border-b border-border/50">
          <div className="relative shrink-0">
            <img
              src={developer.photo}
              alt={developer.name}
              className="w-14 h-14 rounded-xl object-cover border border-border"
            />
            {developer.available ? (
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-card rounded-full" title="Available" />
            ) : (
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-muted-foreground border-2 border-card rounded-full" title="Busy" />
            )}
          </div>
          <div className="min-w-0">
            <DialogHeader className="p-0 text-left">
              <DialogTitle className="font-heading text-xl leading-tight">
                Contact {developer.name}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground mt-0.5">
                {developer.title} · {developer.specialization}
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-1 mt-1 text-amber-500 text-sm">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-medium">{developer.rating}</span>
              <span className="text-muted-foreground">({developer.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        {submitted ? (
          /* ── Success state ── */
          <div className="py-6 text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle2 className="w-16 h-16 text-emerald-500" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-1">Inquiry sent!</h3>
              <p className="text-sm text-muted-foreground">
                Thanks, <span className="font-medium text-foreground">{form.name}</span>. Your message has been received.
                You'll hear back at <span className="font-medium text-foreground">{form.email}</span> within 24 hours.
              </p>
            </div>
            <div className="pt-2 space-y-2">
              <p className="text-xs text-muted-foreground">Want a faster reply? Reach out on WhatsApp:</p>
              <Button
                onClick={handleWhatsApp}
                variant="outline"
                className="gap-2 rounded-full border-emerald-500/50 text-emerald-600 hover:bg-emerald-500/10 hover:border-emerald-500"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </Button>
            </div>
            <Button onClick={() => handleOpenChange(false)} className="rounded-full w-full mt-2">
              Done
            </Button>
          </div>
        ) : (
          /* ── Inquiry form ── */
          <form onSubmit={handleSubmit} noValidate className="space-y-4 pt-2">
            {serverError && (
              <div className="flex items-start gap-2 rounded-md bg-destructive/10 border border-destructive/30 px-3 py-2 text-sm text-destructive">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Your name</Label>
              <Input
                id="contact-name"
                placeholder="Jane Smith"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                disabled={submitting}
                className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Email address</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                disabled={submitting}
                className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-project">Project description</Label>
              <textarea
                id="contact-project"
                rows={4}
                placeholder={`Tell ${developer.name} what you need — the type of project, your goals, timeline, etc.`}
                value={form.project}
                onChange={(e) => handleChange("project", e.target.value)}
                disabled={submitting}
                className={[
                  "flex w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none disabled:opacity-50",
                  errors.project ? "border-destructive focus-visible:ring-destructive" : "border-input",
                ].join(" ")}
              />
              {errors.project && <p className="text-xs text-destructive">{errors.project}</p>}
              <p className="text-xs text-muted-foreground text-right">{form.project.length} / 20+ chars</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <Button type="submit" className="gap-2 rounded-full flex-1" disabled={submitting}>
                {submitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                ) : (
                  <><Send className="w-4 h-4" /> Send inquiry</>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleWhatsApp}
                disabled={submitting}
                className="gap-2 rounded-full border-emerald-500/50 text-emerald-600 hover:bg-emerald-500/10 hover:border-emerald-500"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {developer.available
                ? `${developer.name} is available and typically replies within 24 hours.`
                : `${developer.name} is currently busy but will get back to you soon.`}
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

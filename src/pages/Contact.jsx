import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    goals: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "3acf3b65-e969-463a-ae92-105c9815a907",
          name: form.name,
          email: form.email,
          phone: form.phone,
          goals: form.goals,
          description: form.description,
          subject: "New enquiry from WebBuildora.com",
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message received — we'll be in touch within 24 hours.");
        setForm({ name: "", email: "", phone: "", goals: "", description: "" });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <section className="pt-40 pb-32 relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-mesh pointer-events-none" />

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Contact</p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] text-balance">
              Let's talk about <span className="gradient-text-brand">your project</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Tell us where you are and where you want to go. We'll reply within one business day.
            </p>

            <div className="mt-12 space-y-5">
              {[
                { Icon: Mail, label: "Email", value: "webbuildora@gmail.com", href: "mailto:webbuildora@gmail.com" },
                { Icon: Phone, label: "Phone", value: "+94 72 558 5509", href: "tel:+94725585509" },
                { Icon: MapPin, label: "Studio", value: "Colombo, Sri Lanka" },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl glass grid place-items-center text-primary">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="glass rounded-3xl p-8 md:p-10 space-y-6 relative overflow-hidden"
            >
              <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-primary/20 blur-[100px] pointer-events-none" />

              <div className="relative">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Your name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none focus:ring-0 py-3 text-lg transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Jane Doe"
                />
              </div>

              <div className="relative">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email address</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none focus:ring-0 py-3 text-lg transition-colors placeholder:text-muted-foreground/50"
                  placeholder="jane@company.com"
                />
              </div>

              <div className="relative">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Phone number</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none focus:ring-0 py-3 text-lg transition-colors placeholder:text-muted-foreground/50"
                  placeholder="+94 77 123 4567"
                />
              </div>

              <div className="relative">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Project goals</label>
                <input
                  required
                  value={form.goals}
                  onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none focus:ring-0 py-3 text-lg transition-colors placeholder:text-muted-foreground/50"
                  placeholder="e.g. Increase sales, build brand awareness…"
                />
              </div>

              <div className="relative">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Project description</label>
                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none focus:ring-0 py-3 text-lg resize-none transition-colors placeholder:text-muted-foreground/50"
                  placeholder="Tell us about your project, timeline, budget range…"
                />
              </div>

              <Button type="submit" variant="hero" size="xl" disabled={submitting} className="w-full">
                {submitting ? "Sending..." : <><Send size={16} /> Send message</>}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                By sending you agree to our friendly response policy. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
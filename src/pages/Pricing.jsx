import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import FAQ from "@/components/sections/FAQ";

const plans = [
  {
    name: "Launch", price: "$2,400", tag: "For new brands",
    desc: "Get online fast — via custom React build or WordPress, whichever suits your workflow.",
    features: ["Up to 5 pages", "Custom design", "Mobile responsive", "On-page SEO", "WordPress or React", "30-day support"],
    highlight: false,
  },
  {
    name: "Growth", price: "$5,900", tag: "Most popular",
    desc: "Conversion-engineered websites for ambitious brands — coded or CMS-powered.",
    features: ["Up to 12 pages", "Custom interactions", "Headless CMS or WordPress", "Advanced SEO", "Analytics + tracking", "60-day support", "Performance audit"],
    highlight: true,
  },
  {
    name: "Powerhouse", price: "Custom", tag: "Enterprise",
    desc: "Bespoke MERN stack platforms, e-commerce, and ongoing partnership.",
    features: ["Unlimited pages", "Bespoke design system", "Full MERN stack / E-commerce", "API integrations", "Dedicated team", "Ongoing retainer", "Quarterly strategy"],
    highlight: false,
  },
];

const Pricing = () => (
  <>
    <section className="pt-40 pb-16">
      <div className="container max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Pricing</p>
        <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-balance">
          Transparent pricing. <br />
          <span className="gradient-text-brand">Outsized outcomes.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Pick a starting point — custom code or WordPress. We'll tailor the scope to your goals.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`relative h-full p-10 rounded-3xl flex flex-col ${
                  p.highlight
                    ? "bg-gradient-to-br from-primary/20 via-card to-secondary/15 border border-primary/40 shadow-[0_30px_80px_-20px_hsl(var(--primary)/0.5)] lg:scale-105"
                    : "glass"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-xs font-semibold uppercase tracking-widest text-white shadow-[0_0_20px_hsl(var(--primary)/0.7)] inline-flex items-center gap-1.5">
                    <Sparkles size={12} /> Most popular
                  </div>
                )}
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{p.tag}</p>
                <h2 className="font-display text-3xl font-bold mb-3">{p.name}</h2>
                {/* <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-display text-5xl font-bold gradient-text">{p.price}</span>
                  {p.price !== "Custom" && <span className="text-sm text-muted-foreground">starting</span>}
                </div> */}
                <p className="text-muted-foreground mb-8">{p.desc}</p>
                <ul className="space-y-3 mb-10 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className={`mt-0.5 h-5 w-5 rounded-full grid place-items-center shrink-0 ${p.highlight ? "bg-gradient-primary" : "bg-primary/15"}`}>
                        <Check size={12} className={p.highlight ? "text-white" : "text-primary"} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.highlight ? "hero" : "glass"} size="lg" className="w-full">
                  <Link to="/contact">{p.price === "Custom" ? "Talk to us" : "Get started"}</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <FAQ />
  </>
);

export default Pricing;

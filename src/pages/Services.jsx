import {
  Layout, ShoppingBag, Palette, Search, Wrench, Megaphone, Check,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";
import Process from "@/components/sections/Process";

const services = [
  {
    icon: Layout, title: "Website Design & Development",
    desc: "Custom-crafted brand websites that convert visitors into believers — built with React/Next.js or WordPress, whichever fits your needs best.",
    features: ["Brand-led art direction", "Custom interactions", "Headless CMS or WordPress", "Sub-1s load times"],
  },
  {
    icon: ShoppingBag, title: "E-commerce Development",
    desc: "High-converting storefronts on Shopify, headless, WooCommerce, or fully custom MERN stack.",
    features: ["Shopify Plus & headless", "WooCommerce / WordPress", "Custom checkout flows", "Analytics + tracking"],
  },
  {
    icon: Palette, title: "UI/UX Design",
    desc: "Research-grounded interface design and scalable design systems — for coded builds and CMS platforms alike.",
    features: ["UX research", "Prototyping", "Design systems", "Motion + interaction"],
  },
  {
    icon: Search, title: "SEO Optimization",
    desc: "Technical SEO and content strategy that compounds over time — works across React, Next.js, and WordPress sites.",
    features: ["Technical audits", "Content strategy", "Core Web Vitals", "Schema + AI search"],
  },
  {
    icon: Wrench, title: "Maintenance & Support",
    desc: "Proactive monitoring and continuous improvement — including plugin management for WordPress sites.",
    features: ["Uptime monitoring", "Security patches", "WordPress plugin care", "Growth experiments"],
  },
  {
    icon: Megaphone, title: "Digital Marketing",
    desc: "Paid acquisition, lifecycle email, and analytics that scale — across any platform we build on.",
    features: ["Performance ads", "Email lifecycle", "CRO experiments", "Attribution"],
  },
];

const Services = () => {
  return (
    <>
      <section className="pt-40 pb-20">
        <div className="container max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Services</p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-balance">
            Everything you need to <span className="gradient-text-brand">win online</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Six tightly integrated disciplines. One team. Zero hand-offs.
            We deliver via custom code <span className="text-foreground font-medium">and</span> WordPress — whatever the brief demands.
          </p>
        </div>
      </section>

      {/* How we build callout */}
      <section className="pb-8">
        <div className="container">
          <div className="glass rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start border border-primary/20">
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Custom code</p>
              <h3 className="font-display text-xl font-bold mb-2">React + MERN Stack</h3>
              <p className="text-muted-foreground text-sm">
                For complex web apps, SaaS platforms, and brands that need total control — we engineer from scratch
                using MongoDB, Express, React, and Node.js. Performance-first, infinitely scalable.
              </p>
            </div>
            <div className="hidden md:block w-px self-stretch bg-border/60" />
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest text-accent mb-2">CMS delivery</p>
              <h3 className="font-display text-xl font-bold mb-2">WordPress & Elementor</h3>
              <p className="text-muted-foreground text-sm">
                For brands that need speed-to-market, easy content management, and a familiar editing experience —
                we build polished, fast WordPress sites with pixel-perfect custom themes and Elementor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 60}>
                <div className="group p-10 rounded-3xl glass h-full hover:border-primary/40 transition-all" data-cursor-hover>
                  <div className="flex items-start gap-5 mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-primary grid place-items-center shrink-0 group-hover:scale-110 transition-transform">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold">{s.title}</h2>
                      <p className="text-muted-foreground mt-1">{s.desc}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mt-6 pt-6 border-t border-border/60">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm">
                        <Check size={16} className="text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Process />
      <FinalCTA />
    </>
  );
};

export default Services;

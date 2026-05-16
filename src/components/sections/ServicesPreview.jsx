import { Link } from "react-router-dom";
import {
  Layout as LayoutIcon, ShoppingBag, Palette, Search, Wrench, Megaphone, ArrowUpRight,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: LayoutIcon, title: "Website Design", desc: "Custom-crafted experiences built with React or WordPress — whatever the brief demands.", tone: "primary" },
  { icon: ShoppingBag, title: "E-commerce Development", desc: "Conversion-engineered storefronts built on Shopify, WooCommerce, and custom MERN stacks.", tone: "secondary" },
  { icon: Palette, title: "UI/UX Design", desc: "Research-driven interfaces, interaction design, and design systems that scale.", tone: "primary" },
  { icon: Search, title: "SEO Optimization", desc: "Technical SEO, content strategy, and Core Web Vitals tuning to dominate SERPs.", tone: "secondary" },
  { icon: Wrench, title: "Maintenance & Support", desc: "Proactive monitoring, security patches, and WordPress plugin management.", tone: "primary" },
  { icon: Megaphone, title: "Digital Marketing", desc: "Performance ads, lifecycle email, and analytics that compound your growth.", tone: "secondary" },
];

const ServicesPreview = () => (
  <section id="services" className="py-32 relative">
    <div className="container">
      <SectionHeading
        eyebrow="What we do"
        title={<>Six disciplines. <span className="gradient-text-brand">One ruthless</span> standard.</>}
        subtitle="Strategy, design, engineering and growth — under one roof. We deliver via custom code and WordPress, for brands that refuse to look like everyone else."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-16">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={i * 60}>
              <Link
                to="/services"
                className="group relative block p-8 rounded-3xl glass overflow-hidden h-full hover:-translate-y-1 transition-all duration-500"
                data-cursor-hover
              >
                <div className={`absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 ${s.tone === "primary" ? "bg-primary/40" : "bg-secondary/40"}`} />
                <div className="relative">
                  <div className={`inline-flex h-14 w-14 rounded-2xl items-center justify-center mb-6 ${s.tone === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"} group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium opacity-60 group-hover:opacity-100 group-hover:gap-3 transition-all">
                    Learn more <ArrowUpRight size={16} />
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesPreview;

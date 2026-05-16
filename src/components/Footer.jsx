import { Link } from "react-router-dom";
import { Github, Instagram, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="relative mt-32 border-t border-border/60">
    <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    <div className="container py-20">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
              <span className="font-display font-bold text-white">W</span>
            </div>
            <span className="font-display font-bold text-xl">WebBuildora</span>
          </div>
          <h3 className="font-display text-3xl md:text-4xl text-balance leading-tight mb-6">
            Let's build something <span className="gradient-text-brand">unforgettable</span>.
          </h3>
          <a href="mailto:webbuildora@gmail.com" className="inline-flex items-center gap-2 text-lg group">
            webbuildora@gmail.com
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
          </a>
          <p className="text-muted-foreground mt-6 max-w-sm">
            Colombo, Sri Lanka — serving brands worldwide. Custom code & WordPress delivery. Available for select projects in 2026.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-muted-foreground mb-4 uppercase tracking-widest text-xs">Studio</p>
            <ul className="space-y-3">
              {[["About", "/about"], ["Services", "/services"], ["Work", "/portfolio"], ["Pricing", "/pricing"]].map(([l, to]) => (
                <li key={l}><Link to={to} className="hover:text-primary transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-muted-foreground mb-4 uppercase tracking-widest text-xs">Resources</p>
            <ul className="space-y-3">
              {[["Blog", "/blog"], ["Contact", "/contact"], ["Process", "#"], ["FAQ", "#"]].map(([l, to]) => (
                <li key={l}><Link to={to} className="hover:text-primary transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-muted-foreground mb-4 uppercase tracking-widest text-xs">Social</p>
            <ul className="space-y-3">
              {[[Linkedin, "LinkedIn"], [Instagram, "Instagram"], [Twitter, "Twitter"], [Github, "GitHub"]].map(([Icon, name]) => (
                <li key={name}>
                  <a href="#" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                    <Icon size={14} /> {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} WebBuildora. Crafted with obsession.</p>
        <p className="font-mono">v2026.04 · MERN + WordPress · Built in Sri Lanka, shipped globally</p>
      </div>
    </div>
  </footer>
);

export default Footer;

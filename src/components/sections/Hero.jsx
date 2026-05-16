import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroOrb from "@/assets/hero-orb.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Backdrop layers */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-mesh pointer-events-none" />

      {/* Floating orb — crimson-tinted */}
      <div className="absolute -right-32 top-20 w-[800px] h-[800px] opacity-60 pointer-events-none">
        <img
          src={heroOrb}
          alt=""
          className="w-full h-full object-cover rounded-full blur-2xl animate-float"
          style={{ filter: "hue-rotate(-40deg) saturate(1.3) brightness(0.85)" }}
          width={800}
          height={800}
        />
      </div>
      {/* Ember ambient blob — bottom left */}
      <div className="absolute -left-40 -bottom-40 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[120px] pointer-events-none" />
      {/* Crimson ambient blob — top right corner */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full bg-primary/15 blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Award-winning digital agency · Est. Sri Lanka
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.75rem,7vw,7rem)] leading-[0.95] tracking-tight text-balance">
            We Don't Just <br className="hidden md:block" />
            Build <span className="italic font-light text-muted-foreground">Websites</span> — <br className="hidden md:block" />
            We Build <span className="gradient-text-brand">Digital Powerhouses</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty">
            Helping ambitious brands dominate online with cutting-edge design, ruthless performance,
            and conversion-obsessed engineering.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">
                Start Your Project
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/portfolio">Explore Our Work</Link>
            </Button>
          </div>

          <div className="mt-20 flex flex-wrap gap-x-12 gap-y-6">
            {[
              { k: "20+", v: "Projects shipped" },
              { k: "5", v: "Countries served" },
              { k: "4.9★", v: "Avg. client rating" },
              { k: "98%", v: "Retention" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
                  {s.k}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
    </section>
  );
};

export default Hero;

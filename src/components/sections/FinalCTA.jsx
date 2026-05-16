import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FinalCTA = () => (
  <section className="py-32 relative">
    <div className="container">
      <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden p-10 md:p-20 text-center glass noise-overlay">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-transparent" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-secondary/40 blur-[140px]" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Ready when you are</p>
          <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
            Have a project in mind? <br />
            <span className="gradient-text-brand">Let's build the future.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            We take on a limited number of projects each quarter. Tell us about yours.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">Start Your Project <ArrowRight size={18} /></Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="webbuildora@gmail.com">Email us directly</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FinalCTA;

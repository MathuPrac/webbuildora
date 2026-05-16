import { Zap, Globe, Trophy, Eye } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const items = [
  { icon: Zap, title: "Speed-obsessed", text: "Sub-1s loads. 95+ Lighthouse. Every. Single. Time." },
  { icon: Eye, title: "Design that converts", text: "Pixel-precise interfaces grounded in behavioral data." },
  { icon: Globe, title: "Global mindset", text: "Sri Lankan craft, serving 27 countries across 4 continents." },
  { icon: Trophy, title: "Awwwards-grade", text: "Designs recognized by global jurors and competitors alike." },
];

const WhyChooseUs = () => (
  <section className="py-32 relative">
    <div className="container">
      <div className="grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Why WebBuildora"
            title={<>Built for brands that <span className="gradient-text-gold italic">refuse</span> to be average.</>}
            subtitle="We don't deliver projects — we engineer outcomes. Every pixel, every interaction, every line of code is in service of your bottom line."
          />
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <Reveal key={it.title} delay={i * 80}>
                <div className="group relative p-7 rounded-3xl glass h-full hover:border-primary/40 transition-all duration-500" data-cursor-hover>
                  <Icon size={32} className="text-primary mb-5 group-hover:scale-110 transition-transform" />
                  <h3 className="font-display text-xl font-bold mb-2">{it.title}</h3>
                  <p className="text-muted-foreground text-sm">{it.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;

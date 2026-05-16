// Technologies We Use — replaces the old "trusted brands" marquee
// Includes WordPress alongside the coded stack to reflect both delivery methods

const technologies = [
  { name: "React", icon: "⚛" },
  { name: "Node.js", icon: "⬡" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Express", icon: "⚡" },
  { name: "WordPress", icon: "Ⓦ" },
  { name: "Next.js", icon: "▲" },
  { name: "Shopify", icon: "🛍" },
  { name: "Tailwind", icon: "🌊" },
  { name: "Vite", icon: "⚡" },
  { name: "MySQL", icon: "🐬" },
  { name: "Figma", icon: "🎨" },
  { name: "Elementor", icon: "⬛" },
];

const TrustBar = () => {
  const doubled = [...technologies, ...technologies];

  return (
    <section className="py-16 border-y border-border/60 overflow-hidden">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-10">
        Technologies & platforms we build with
      </p>
      <div className="relative">
        <div className="flex marquee gap-12 w-max">
          {doubled.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-muted-foreground/50 hover:text-foreground transition-colors whitespace-nowrap group"
            >
              <span
                className="text-xl leading-none group-hover:text-primary transition-colors"
                aria-hidden="true"
              >
                {tech.icon}
              </span>
              <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>
    </section>
  );
};

export default TrustBar;

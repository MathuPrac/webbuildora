const SectionHeading = ({ eyebrow, title, subtitle, align = "center", className = "" }) => {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg text-muted-foreground text-balance">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeading;

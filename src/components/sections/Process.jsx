import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  { n: "01", title: "Discover", text: "Stakeholder interviews, market audits, user research and a sharp brief." },
  { n: "02", title: "Design", text: "Brand-led art direction, prototypes, and motion explorations." },
  { n: "03", title: "Develop", text: "Hand-crafted builds — MERN stack for complex apps, WordPress for CMS-first projects." },
  { n: "04", title: "Launch", text: "QA, SEO, analytics, and a growth roadmap to compound results." },
];

const Process = () => (
  <section className="py-32 relative">
    <div className="container">
      <SectionHeading
        eyebrow="Our process"
        title={<>From spark to <span className="gradient-text-brand">scaled</span>, in four moves.</>}
      />

      <div className="relative mt-20">
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="relative">
                <div className="hidden lg:block absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
                <div className="p-7 rounded-3xl glass h-full hover:border-primary/40 transition-all" data-cursor-hover>
                  <div className="font-display font-bold text-5xl gradient-text-brand mb-4">{s.n}</div>
                  <h3 className="font-display text-2xl font-bold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Process;

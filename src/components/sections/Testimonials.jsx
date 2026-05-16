import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const items = [
  { quote: "WebBuildora redefined what we thought a website could do for our brand. Conversions doubled within 6 weeks of launch.", name: "Amelia Chen", role: "CMO, Velour Atelier", rating: 5 },
  { quote: "Easily the most thoughtful design partner we've ever worked with. They sweat every interaction. Every. Single. One.", name: "Marcus Reid", role: "Founder, Lumen Analytics", rating: 5 },
  { quote: "From the first call I knew this was different. Strategy, taste, and execution at world-class level — from Sri Lanka.", name: "Priya Anand", role: "Head of Brand, Halcyon", rating: 5 },
  { quote: "The portfolio site they built for us got featured on Awwwards in week one. Speaks for itself.", name: "Tomás Vega", role: "Creative Director, Sunvater", rating: 5 },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-32 relative">
      <div className="container">
        <SectionHeading
          eyebrow="Client love"
          title={<>What founders <span className="gradient-text-brand">say</span> after we ship.</>}
        />

        <div className="relative mt-16 max-w-4xl mx-auto">
          <div className="relative rounded-3xl glass p-10 md:p-14 overflow-hidden">
            <Quote className="absolute -top-4 -left-2 text-primary/20" size={120} />
            <div className="relative min-h-[220px]">
              {items.map((it, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 ${
                    i === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
                  }`}
                >
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: it.rating }).map((_, s) => (
                      <Star key={s} size={18} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="font-display text-2xl md:text-3xl leading-snug text-balance">
                    "{it.quote}"
                  </p>
                  <div className="mt-8">
                    <div className="font-semibold">{it.name}</div>
                    <div className="text-sm text-muted-foreground">{it.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-primary" : "w-4 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

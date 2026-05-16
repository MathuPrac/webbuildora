import { Linkedin, Instagram, Facebook } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const team = [
  { name: "Dilan Perera", role: "Founder · Creative Director", img: team1 },
  { name: "Anika Fernando", role: "Lead UI/UX Designer", img: team2 },
  { name: "Ravi Senaratne", role: "Head of Engineering", img: team3 },
  { name: "Mira Jayawardena", role: "Growth & Strategy", img: team4 },
];

const About = () => {
  return (
    <>
      <section className="pt-40 pb-24 relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 bg-mesh" />
        <div className="container relative">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">About WebBuildora</p>
            <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] text-balance">
              A studio built on <span className="gradient-text-brand">global ambition</span> and <span className="italic font-light text-muted-foreground">Sri Lankan</span> craft.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Founded in Colombo. Trusted in New York, London, Dubai, Sydney, Berlin, and Singapore.
              We're a small, senior team obsessed with making the internet feel less generic.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container grid lg:grid-cols-2 gap-16">
          <Reveal>
            <div className="glass rounded-3xl p-10 h-full">
              <h2 className="font-display text-3xl font-bold mb-4">Our mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To build digital products that don't apologize for being beautiful. We believe great
                design is a multiplier — for revenue, for trust, for culture. Every brand we touch
                should feel sharper, faster, and more alive after we ship.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass rounded-3xl p-10 h-full">
              <h2 className="font-display text-3xl font-bold mb-4">Our vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To prove that world-class digital craft can come from anywhere. We're putting Sri Lanka
                on the global creative map — one award-winning launch, one delighted founder at a time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* <section className="py-24">
        <div className="container">
          <SectionHeading
            eyebrow="The people"
            title={<>A small team. <span className="gradient-text-brand">Big standards</span>.</>}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <div className="group relative rounded-3xl overflow-hidden glass" data-cursor-hover>
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={m.img}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-xl font-bold">{m.name}</h3>
                    <p className="text-sm text-muted-foreground">{m.role}</p>
                    <div className="flex gap-2 mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      {[Linkedin, Instagram, Facebook].map((Icon, k) => (
                        <a
                          key={k}
                          href="#"
                          aria-label="social"
                          className="h-9 w-9 grid place-items-center rounded-full glass hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Icon size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <FinalCTA />
    </>
  );
};

export default About;

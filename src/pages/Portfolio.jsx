import { useState, useEffect, useMemo } from "react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import FinalCTA from "@/components/sections/FinalCTA";
import { projects as staticProjects, categories } from "@/data/projects";

const Portfolio = () => {
  const [projects, setProjects] = useState(staticProjects);
  const [active, setActive] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/portfolio", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("API unavailable");
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.projects) && data.projects.length > 0) {
          // Merge API data with local images (static images are already in build)
          setProjects(
            data.projects.map((p, i) => ({
              ...staticProjects[i % staticProjects.length],
              ...p,
              image: staticProjects[i % staticProjects.length].image,
            }))
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects]
  );

  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Selected work</p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-balance">
            Brands we've helped <span className="gradient-text-brand">go further</span>.
          </h1>
        </div>
      </section>

      {/* Category filter pills — also parallelogram */}
      <section className="pb-10">
        <div className="container">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`wb-pill px-5 py-2.5 text-sm font-medium transition-all ${
                  active === c
                    ? "bg-gradient-primary text-white shadow-[0_0_20px_hsl(var(--primary)/0.6)]"
                    : "glass hover:border-primary/40"
                }`}
                data-cursor-hover
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="container">
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="rounded-3xl glass aspect-[16/10] animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <ProjectCard project={p} large />
                </Reveal>
              ))}
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default Portfolio;

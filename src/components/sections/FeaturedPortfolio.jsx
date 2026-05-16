import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const FeaturedPortfolio = () => {
  const featured = projects.slice(0, 4);
  return (
    <section className="py-32 relative">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title={<>Recent <span className="gradient-text-brand">obsessions</span>.</>}
            className="!mx-0"
          />
          <Button asChild variant="glass">
            <Link to="/portfolio">View all projects <ArrowRight size={16} /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProjectCard project={p} large />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPortfolio;

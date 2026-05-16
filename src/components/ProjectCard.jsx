import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const ProjectCard = ({ project, large = false }) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative rounded-3xl overflow-hidden glass cursor-none"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
      }}
      data-cursor-hover
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full glass text-xs uppercase tracking-widest">
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground font-mono">{project.year}</span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-1">{project.title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{project.client}</p>
          <div className="flex flex-wrap gap-2 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
            {project.tags.map((t) => (
              <span key={t} className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-border/80">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute top-5 right-5 h-12 w-12 rounded-full bg-gradient-primary grid place-items-center translate-x-4 -translate-y-4 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_30px_hsl(var(--primary)/0.7)]">
          <ArrowUpRight size={20} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

// Fallback static posts shown while API loads or if it fails
const fallbackPosts = [
  {
    slug: "why-every-business-needs-a-website-in-2026",
    title: "Why Every Business Needs a Website in 2026",
    excerpt: "Social platforms are renting your audience. A great website is the only digital asset you truly own — here's why it matters more than ever.",
    image: blog1, date: "Apr 18, 2026", read: "6 min", category: "Strategy",
  },
  {
    slug: "top-web-design-trends-that-convert",
    title: "Top Web Design Trends That Convert",
    excerpt: "From bento grids to kinetic typography — the 2026 design moves that actually move metrics, and the ones to skip.",
    image: blog2, date: "Apr 02, 2026", read: "8 min", category: "Design",
  },
  {
    slug: "seo-strategies-that-actually-work",
    title: "SEO Strategies That Actually Work",
    excerpt: "Forget the hacks. Real SEO in the AI-search era is about genuine authority, technical excellence, and patience. Here's the playbook.",
    image: blog3, date: "Mar 21, 2026", read: "10 min", category: "SEO",
  },
];

// Image map for fallback when API returns posts without local image paths
const imageMap = { 0: blog1, 1: blog2, 2: blog3 };

const Blog = () => {
  const [posts, setPosts] = useState(fallbackPosts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/blog?limit=9", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("API unavailable");
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.posts) && data.posts.length > 0) {
          // Merge API posts with local images for display
          setPosts(
            data.posts.map((p, i) => ({
              ...p,
              image: p.image || imageMap[i % 3],
            }))
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          // Silently fall back to static posts
          setError(null);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">Journal</p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-balance">
            Ideas worth <span className="gradient-text-brand">building</span> on.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Field notes from the studio on design, engineering, and growth.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container">
          {loading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="rounded-3xl glass overflow-hidden animate-pulse">
                  <div className="aspect-[16/10] bg-muted" />
                  <div className="p-7 space-y-3">
                    <div className="h-3 bg-muted rounded w-1/3" />
                    <div className="h-5 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p, i) => (
                <Reveal key={p.slug || i} delay={i * 80}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group block rounded-3xl glass overflow-hidden h-full hover:-translate-y-1 transition-all duration-500"
                    data-cursor-hover
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-7">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                        <span className="px-2.5 py-1 rounded-full bg-primary/15 text-primary uppercase tracking-widest">
                          {p.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} /> {p.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} /> {p.read}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold leading-tight mb-3">
                        {p.title}
                      </h2>
                      <p className="text-muted-foreground text-sm">{p.excerpt}</p>
                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                        Read article{" "}
                        <ArrowUpRight
                          size={14}
                          className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default Blog;

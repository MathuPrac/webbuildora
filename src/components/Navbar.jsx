import { useEffect, useState } from "react";
import { Link, NavLink as RNavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container">
        <div
          className={`flex items-center justify-between rounded-full px-4 md:px-6 transition-all duration-500 ${
            scrolled ? "glass py-2.5" : "py-3"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-[0_0_20px_hsl(10_72%_46%/0.55)] group-hover:scale-110 transition-transform">
              <span className="font-display font-bold text-lg text-white">W</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-primary blur-md opacity-50 -z-10" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              WebBuildora
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <RNavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-white/5 border border-white/10" />
                    )}
                  </>
                )}
              </RNavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild variant="hero" size="sm" className="hidden md:inline-flex">
              <Link to="/contact">Start Project</Link>
            </Button>
            <button
              className="lg:hidden h-10 w-10 grid place-items-center rounded-full glass"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden mt-3 glass rounded-3xl p-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="px-4 py-3 rounded-2xl hover:bg-white/5 text-sm font-medium"
                >
                  {l.label}
                </Link>
              ))}
              <Button asChild variant="hero" size="sm" className="mt-2">
                <Link to="/contact">Start Project</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <section className="min-h-screen grid place-items-center text-center px-4">
    <div>
      <div className="font-display font-bold text-[clamp(6rem,20vw,14rem)] leading-none gradient-text-brand opacity-20 select-none">
        404
      </div>
      <h1 className="font-display text-4xl font-bold -mt-6 mb-4">Page not found</h1>
      <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Button asChild variant="hero" size="lg">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  </section>
);

export default NotFound;

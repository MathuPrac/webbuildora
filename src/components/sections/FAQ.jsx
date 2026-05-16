import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  { q: "How long does a typical project take?", a: "Most marketing sites ship in 4–6 weeks. Larger e-commerce or SaaS builds run 8–14 weeks. WordPress projects can be faster — 2–4 weeks for standard builds. We share a custom timeline after discovery." },
  { q: "Do you build with WordPress?", a: "Yes — for clients who need easy content management and fast delivery, we build polished WordPress sites with custom themes and Elementor. For complex web apps and SaaS platforms, we use our custom MERN stack (MongoDB, Express, React, Node.js)." },
  { q: "Do you work with international clients?", a: "Yes — over 60% of our work is for brands outside Sri Lanka. We operate in your timezone with structured async + live working sessions." },
  { q: "What's included in your pricing?", a: "Strategy, design, development, content support, QA, launch, and 30 days of post-launch support. No hidden fees, ever." },
  { q: "Can you redesign an existing website?", a: "Absolutely. Many of our best projects are rescues of underperforming sites — whether coded or WordPress. We audit, re-architect, and re-launch." },
  { q: "Do you offer ongoing maintenance?", a: "Yes — flexible monthly retainers covering monitoring, updates, optimization, and continuous improvement. Includes WordPress plugin and security management." },
  { q: "What tech stack do you use?", a: "We tailor the stack to the brief. For custom builds: React, Node.js, Express, MongoDB (MERN). For CMS-driven sites: WordPress, Elementor, WooCommerce. We also work with Next.js, Shopify, and Sanity." },
];

const FAQ = () => {
  return (
    <section className="py-32 relative">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow="FAQ" title={<>Questions, <span className="gradient-text-brand">answered</span>.</>} />
        <Accordion type="single" collapsible className="mt-14 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`f-${i}`}
              className="glass rounded-2xl px-6 border-0 data-[state=open]:border-primary/40 data-[state=open]:border"
            >
              <AccordionTrigger className="text-left font-display text-lg font-semibold hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;

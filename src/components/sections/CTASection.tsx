import { ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const CTASection = () => (
  <section id="cta" className="section-padding">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="relative rounded-2xl border border-primary/20 bg-primary/5 p-12 md:p-20 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Transform Operations.<br />
              <span className="text-gradient">Enforce Control. Scale Intelligence.</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg">
              Join leading enterprises using OPS COMPASS to govern operations with AI-powered precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#" className="inline-flex h-12 px-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all duration-200 hover:opacity-90 gap-2">
                Book a Demo <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#" className="inline-flex h-12 px-8 items-center justify-center rounded-lg border border-border text-foreground font-semibold text-sm transition-all duration-200 hover:bg-accent">
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default CTASection;

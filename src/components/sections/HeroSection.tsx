import { useEffect, useState } from "react";
import { ArrowRight, Shield, Users, FileCheck } from "lucide-react";

const typingTexts = [
  "Create corrective action for failed QA batch…",
  "Generate warehouse safety checklist…",
  "Show plants below compliance threshold…",
  "Assign audit task to regional QA lead…",
];

const HeroSection = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentText.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setIsDeleting(false);
            setTextIndex((i) => (i + 1) % typingTexts.length);
          }
        }
      },
      isDeleting ? 30 : 50
    );
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" style={{ background: "var(--hero-gradient)" }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "40px 40px" }} />

      <div className="container max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase px-4 py-1.5 rounded-full border border-primary/20 text-primary mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              AI Operational Governance Engine
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            From Complexity to Control
            <br />
            <span className="text-gradient">— Powered by AI</span>
          </h1>

          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Design workflows, automate operations, and gain real-time operational intelligence using natural language.
          </p>

          {/* Typing animation mockup */}
          <div className="animate-fade-up-delay-2 max-w-xl mx-auto mb-10 rounded-xl border border-border bg-card p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-primary/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
              <span className="ml-auto text-[10px] text-muted-foreground font-medium">OPS COMPASS AI</span>
            </div>
            <div className="bg-background rounded-lg px-4 py-3 text-left">
              <span className="text-sm text-muted-foreground font-mono">
                {typingTexts[textIndex].substring(0, charIndex)}
                <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">AI Processing</span>
              <span>→ Workflow generated → Audit logged</span>
            </div>
          </div>

          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a href="#cta" className="inline-flex h-12 px-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all duration-200 hover:opacity-90 gap-2 animate-pulse-glow">
              Request Demo <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#how-it-works" className="inline-flex h-12 px-8 items-center justify-center rounded-lg border border-border text-foreground font-semibold text-sm transition-all duration-200 hover:bg-accent">
              See How It Works
            </a>
          </div>

          {/* Trust indicators */}
          <div className="animate-fade-up-delay-3 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { icon: Shield, label: "Enterprise-grade security" },
              { icon: Users, label: "RBAC-enabled AI" },
              { icon: FileCheck, label: "Audit-compliant by design" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Icon className="h-4 w-4 text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

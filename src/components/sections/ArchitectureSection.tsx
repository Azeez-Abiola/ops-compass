import ScrollReveal from "../ScrollReveal";

const layers = [
  { label: "AI Orchestration Layer", color: "bg-primary/10 border-primary/20 text-primary" },
  { label: "API Gateway", color: "bg-accent border-border text-foreground" },
  { label: "Workflow Engine", color: "bg-accent border-border text-foreground" },
  { label: "Task Service", color: "bg-accent border-border text-foreground" },
  { label: "Audit Logs & Compliance", color: "bg-primary/5 border-primary/10 text-primary" },
];

const ArchitectureSection = () => (
  <section className="section-padding">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">System Architecture</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Built for Scale & Security</h2>
          <p className="text-muted-foreground">A modular, enterprise-grade architecture designed for resilience and performance.</p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="max-w-lg mx-auto space-y-3">
          {layers.map((l, i) => (
            <div key={l.label} className="relative">
              <div className={`rounded-lg border px-6 py-4 text-center font-medium text-sm ${l.color} transition-all duration-200 hover:scale-[1.02]`}>
                {l.label}
              </div>
              {i < layers.length - 1 && (
                <div className="w-0.5 h-3 bg-border mx-auto" />
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default ArchitectureSection;

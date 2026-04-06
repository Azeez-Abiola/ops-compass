import ScrollReveal from "../ScrollReveal";

const metrics = [
  { value: "60%", label: "Faster workflow configuration" },
  { value: ">90%", label: "AI accuracy" },
  { value: "99.5%", label: "System availability" },
  { value: "100%", label: "Audit traceability" },
];

const MetricsSection = () => (
  <section id="metrics" className="section-padding section-alt">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">Performance & Impact</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Measurable Enterprise Impact</h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <ScrollReveal key={m.label} delay={i * 100}>
            <div className="text-center p-8 rounded-xl border border-border bg-card">
              <div className="text-4xl md:text-5xl font-black text-gradient mb-3">{m.value}</div>
              <p className="text-sm text-muted-foreground">{m.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default MetricsSection;

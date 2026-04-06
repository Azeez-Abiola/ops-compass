import { ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const useCases = [
  {
    input: "Create corrective action for failed QA batch",
    output: "Corrective Action #CA-2847 created → Assigned to QA Lead → Root cause analysis initiated → Deadline: 48hrs → Audit log entry generated",
  },
  {
    input: "Generate warehouse safety checklist for Plant B",
    output: "Safety Checklist #SC-0392 generated → 18 items from OSHA template → Assigned to Plant B Safety Officer → Due: Weekly → Compliance tracked",
  },
  {
    input: "Show plants below compliance threshold",
    output: "3 plants flagged: Plant C (87%), Plant F (91%), Plant H (89%) → Compliance reports generated → Escalation notices sent to regional heads",
  },
];

const UseCasesSection = () => (
  <section id="use-cases" className="section-padding">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">Real-World Scenarios</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">See OPS COMPASS in Action</h2>
          <p className="text-muted-foreground">Natural language commands transformed into governed, auditable operations.</p>
        </div>
      </ScrollReveal>

      <div className="space-y-6 max-w-4xl mx-auto">
        {useCases.map((uc, i) => (
          <ScrollReveal key={i} delay={i * 100}>
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="p-5 border-b border-border bg-primary/5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-primary/10 text-primary">INPUT</span>
                </div>
                <p className="font-mono text-sm font-medium">"{uc.input}"</p>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRight className="h-3 w-3 text-primary" />
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-green-500/10 text-green-600">AI OUTPUT</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{uc.output}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default UseCasesSection;

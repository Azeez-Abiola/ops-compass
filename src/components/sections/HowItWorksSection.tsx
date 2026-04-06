import { MessageCircle, Brain, Cog, ClipboardCheck } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const steps = [
  { icon: MessageCircle, step: "01", title: "Describe Your Need", desc: "Use natural language to express what you need — no forms, no coding required." },
  { icon: Brain, step: "02", title: "AI Understands Context", desc: "The engine interprets your role, department, SLA requirements, and compliance context." },
  { icon: Cog, step: "03", title: "Workflow Generated", desc: "A structured, governed workflow is automatically created with all required steps and approvals." },
  { icon: ClipboardCheck, step: "04", title: "Execute with Traceability", desc: "Every action is tracked with full audit traceability and immutable logs." },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="section-padding">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Four Steps to Intelligent Operations</h2>
          <p className="text-muted-foreground">From natural language input to fully governed execution — in seconds.</p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <ScrollReveal key={s.step} delay={i * 100}>
            <div className="relative text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <span className="text-5xl font-black text-primary/10 absolute top-0 right-4 select-none">{s.step}</span>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-border" />
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;

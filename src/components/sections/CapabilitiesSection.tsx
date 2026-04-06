import { MessageSquare, Workflow, CheckSquare, BarChart3, Lightbulb, ShieldCheck } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const capabilities = [
  { icon: MessageSquare, title: "Natural Language → Task Creation", desc: "Convert plain English instructions into structured, trackable operational tasks instantly." },
  { icon: Workflow, title: "AI Workflow Builder", desc: "Automatically design multi-step workflows based on context, role, and operational requirements." },
  { icon: CheckSquare, title: "Checklist Automation", desc: "Generate dynamic checklists tailored to specific processes, compliance standards, and SLAs." },
  { icon: BarChart3, title: "Conversational Analytics", desc: "Ask questions in plain language and receive real-time operational insights and visualizations." },
  { icon: Lightbulb, title: "Recommendation Engine", desc: "AI-driven suggestions for process optimization, resource allocation, and risk mitigation." },
  { icon: ShieldCheck, title: "Audit Intelligence", desc: "Immutable audit trails with AI-powered anomaly detection and compliance verification." },
];

const CapabilitiesSection = () => (
  <section id="capabilities" className="section-padding section-alt">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">Core Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Intelligent Operations at Every Level</h2>
          <p className="text-muted-foreground">Six AI-powered capabilities that transform how enterprises manage, govern, and optimize their operations.</p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((cap, i) => (
          <ScrollReveal key={cap.title} delay={i * 80}>
            <div className="group p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <cap.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{cap.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cap.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default CapabilitiesSection;

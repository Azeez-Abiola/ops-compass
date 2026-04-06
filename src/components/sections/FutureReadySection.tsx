import { TrendingUp, Zap, GitBranch, Target } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const roadmap = [
  { icon: TrendingUp, title: "Predictive Compliance Scoring", desc: "AI that forecasts compliance risks before they materialize." },
  { icon: Zap, title: "Autonomous Task Execution", desc: "Self-executing workflows for routine operational decisions." },
  { icon: GitBranch, title: "Cross-Plant Benchmarking", desc: "Compare performance across facilities with AI-driven insights." },
  { icon: Target, title: "AI-Driven Optimization", desc: "Continuous process improvement powered by machine learning." },
];

const FutureReadySection = () => (
  <section className="section-padding section-alt">
    <div className="container max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">Roadmap</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Future-Ready AI</h2>
          <p className="text-muted-foreground">Our vision for the next generation of operational intelligence.</p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {roadmap.map((r, i) => (
          <ScrollReveal key={r.title} delay={i * 80}>
            <div className="p-6 rounded-xl border border-border bg-card text-center hover:border-primary/30 transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <r.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default FutureReadySection;

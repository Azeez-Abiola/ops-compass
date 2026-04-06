import { Shield, UserCheck, Lock, Database } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const features = [
  { icon: UserCheck, title: "Role-Based Access Control", desc: "Granular RBAC ensures every user sees and does only what their role permits." },
  { icon: Shield, title: "AI Action Confirmation", desc: "Multi-level confirmation gates prevent unauthorized AI-driven actions." },
  { icon: Lock, title: "Immutable Audit Logs", desc: "Every decision, action, and change is permanently recorded and tamper-proof." },
  { icon: Database, title: "Data Privacy & Multi-Tenancy", desc: "Complete data isolation with enterprise-grade encryption at rest and in transit." },
];

const GovernanceSection = () => (
  <section id="governance" className="section-padding section-alt">
    <div className="container max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <div>
            <span className="text-xs font-medium tracking-wider uppercase text-primary mb-3 block">Enterprise Control</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Governance Built Into Every Layer</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              OPS COMPASS doesn't just automate — it enforces compliance, traceability, and control at every level of your operational hierarchy. Built for boardroom-level confidence.
            </p>
            <div className="space-y-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">Compliance Status</div>
                    <div className="text-xs text-muted-foreground">All systems operational</div>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-600">Passed</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">Audit Trail</div>
                    <div className="text-xs text-muted-foreground">2,847 actions logged today</div>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">Active</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                  <UserCheck className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">RBAC Enforcement</div>
                    <div className="text-xs text-muted-foreground">12 roles, 48 permissions</div>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-600">Enforced</span>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 inset-4 rounded-2xl bg-primary/5 blur-xl" />
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default GovernanceSection;

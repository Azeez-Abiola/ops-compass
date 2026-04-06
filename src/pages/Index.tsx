import Navbar from "../components/Navbar";
import HeroSection from "../components/sections/HeroSection";
import CapabilitiesSection from "../components/sections/CapabilitiesSection";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import GovernanceSection from "../components/sections/GovernanceSection";
import UseCasesSection from "../components/sections/UseCasesSection";
import MetricsSection from "../components/sections/MetricsSection";
import ArchitectureSection from "../components/sections/ArchitectureSection";
import FutureReadySection from "../components/sections/FutureReadySection";
import CTASection from "../components/sections/CTASection";
import Footer from "../components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
    <Navbar />
    <HeroSection />
    <CapabilitiesSection />
    <HowItWorksSection />
    <GovernanceSection />
    <UseCasesSection />
    <MetricsSection />
    <ArchitectureSection />
    <FutureReadySection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;

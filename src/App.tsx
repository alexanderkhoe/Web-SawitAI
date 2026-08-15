import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { InteractiveDashboard } from "./components/InteractiveDashboard";
import { AIAgronomistAdvisor } from "./components/AIAgronomistAdvisor";
import { HarvestCalculator } from "./components/HarvestCalculator";
import { FarmerAccessibility } from "./components/FarmerAccessibility";
import { TestimonialsAndPartners } from "./components/TestimonialsAndPartners";
import { ConsultationModal } from "./components/ConsultationModal";
import { Footer } from "./components/Footer";
import { PlantationBlock } from "./types";

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedBlockForAI, setSelectedBlockForAI] = useState<PlantationBlock | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleOpenAgronomistForBlock = (block: PlantationBlock) => {
    setSelectedBlockForAI(block);
    scrollToSection("agronomist");
  };

  return (
    <div className="min-h-screen bg-[#061e14] text-white font-sans selection:bg-green-400 selection:text-black relative overflow-x-hidden">
      {/* Global Ambient Glow Orbs for Frosted Glass Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-[#22c55e] rounded-full blur-[140px] opacity-20" />
        <div className="absolute top-[35%] -right-[10%] w-[45vw] h-[45vw] bg-[#15803d] rounded-full blur-[160px] opacity-25" />
        <div className="absolute top-[65%] -left-[5%] w-[40vw] h-[40vw] bg-[#22c55e] rounded-full blur-[150px] opacity-20" />
        <div className="absolute -bottom-[10%] right-[10%] w-[55vw] h-[55vw] bg-[#15803d] rounded-full blur-[180px] opacity-30" />
        <div className="absolute top-[18%] right-[15%] w-[30vw] h-[30vw] bg-[#fbbf24] rounded-full blur-[120px] opacity-10" />
      </div>

      {/* Navigation Bar */}
      <div className="relative z-50">
        <Navbar
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onNavigateTo={scrollToSection}
        />
      </div>

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Hero with Live Telemetry Quick Preview */}
        <HeroSection
          onExploreDashboard={() => scrollToSection("dashboard")}
          onConsultAI={() => scrollToSection("agronomist")}
          onOpenCalculator={() => scrollToSection("calculator")}
        />

        {/* 4 Core Pillars / Features */}
        <FeaturesSection
          onOpenDashboard={() => scrollToSection("dashboard")}
          onOpenAgronomist={() => scrollToSection("agronomist")}
        />

        {/* Interactive Dashboard with Block Telemetry, Heatmap & Logistics */}
        <InteractiveDashboard
          onOpenAgronomistForBlock={handleOpenAgronomistForBlock}
        />

        {/* AI Agronomist & Diagnosis */}
        <AIAgronomistAdvisor initialBlock={selectedBlockForAI} />

        {/* Interactive ROI & Plantation Efficiency Calculator */}
        <HarvestCalculator />

        {/* Farmer Accessibility & WhatsApp Bot Demo */}
        <FarmerAccessibility />

        {/* Testimonials & Partners */}
        <TestimonialsAndPartners />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer
          onNavigateTo={scrollToSection}
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />
      </div>

      {/* Free Trial / Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </div>
  );
}

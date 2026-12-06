import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { MotionProvider } from "./motion";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import IntroSection from "./IntroSection";
import ClientsSection from "./ClientsSection";
import ProjectsSection from "./ProjectsSection";
import SolutionsSection from "./SolutionsSection";
import ExperienceSection from "./ExperienceSection";
import ProcessSection from "./ProcessSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import TestimonialsSection from "./TestimonialsSection";
import CTASection from "./CTASection";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen bg-white text-[#111827]">
        <Navbar variant="hero" />
        <main>
          <HeroSection />
          <FeaturesSection />
          <IntroSection />
          <ClientsSection />
          <ProjectsSection />
          <SolutionsSection />
          <ExperienceSection />
          <ProcessSection />
          <WhyChooseUsSection />
          <TestimonialsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}

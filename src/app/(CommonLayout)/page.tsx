import AcademySection from "@/components/herocomponents/AcademySection";
import AdmissionSection from "@/components/herocomponents/AdmissionSection";
import ConvocationGallery from "@/components/herocomponents/ConvocationGallery";
import CorePillarsSection from "@/components/herocomponents/CorePillarsSection";
import HeroSlider from "@/components/herocomponents/HeroSlider";
import ResearchLabsSection from "@/components/herocomponents/ResearchLabsSection";
import StudentLifeSection from "@/components/herocomponents/StudentLifeSection";

export default function Home() {
  return (
    <section className="w-full min-h-screen bg-background">
      {/* Hero Image Slider */}
      <HeroSlider />

      {/* Academy Buildings (Campus Infrastructure) */}
      <AcademySection />

      {/* Admission & Welcome Center Section */}
      <AdmissionSection />

      {/* Student Life & Clubs Section */}
      <StudentLifeSection />

      {/* Research & Laboratories Section */}
      <ResearchLabsSection />

      {/* Convocation & Graduation Gallery Section */}
      <ConvocationGallery />

      {/* Core Pillars & Academy Values Section */}
      <CorePillarsSection />
    </section>
  );
}


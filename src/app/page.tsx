"use client";
import { Navigation } from "@/components/CV/Navigation";
import { HeroSection } from "@/components/CV/HeroSection";
import { ProfessionalSummary } from "@/components/CV/ProfessionalSummary";
import { Experience } from "@/components/CV/Experience";
import { Skills } from "@/components/CV/Skills";
import { FeaturedProjects } from "@/components/CV/FeaturedProjects";
import { Contact } from "@/components/CV/Contact";
import { Footer } from "@/components/CV/Footer";
import { ScrollToTop } from "@/components/CV/ScrollToTop";
import { cvData } from "@/data/cvData";

export default function CVPage() {
  const handleDownload = async () => {
    try {
      // Dynamic imports to avoid SSR issues with @react-pdf/renderer
      const { pdf } = await import("@react-pdf/renderer");
      const { CVDocument } = await import("@/components/CV/PDFDocument");
      
      // Generate the PDF blob
      const blob = await pdf(<CVDocument data={cvData} />).toBlob();
      
      // Create a URL for the blob
      const url = URL.createObjectURL(blob);
      
      // Create a temporary link and trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cvData.personal.name.replace(/\s+/g, "_")}_CV.pdf`;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const showContactInfo = true;

  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand/20">
      <Navigation onDownload={handleDownload} />
      
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20 pt-24">
        <HeroSection showContactInfo={showContactInfo} />
        
        <ProfessionalSummary />
        
        <section className="py-20 border-t border-brand-accent/50" id="experience-and-skills">
          <div className="grid lg:grid-cols-12 gap-16">
            <Experience />
            <Skills />
          </div>
        </section>
        
        <FeaturedProjects />
        
        <Contact showContactInfo={showContactInfo} />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}

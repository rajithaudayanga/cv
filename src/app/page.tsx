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
import { useState } from "react";


export default function CVPage() {
  const handleDownloadSidebar = async () => {
    try {
      const { pdf } = await import("@react-pdf/renderer");
      const { CVDocument } = await import("@/components/CV/PDFDocument");
      const blob = await pdf(<CVDocument data={cvData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cvData.personal.name.replace(/\s+/g, "_")}_CV_Sidebar.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate Sidebar PDF.");
    }
  };

  const handleDownloadMinimalist = async () => {
    try {
      const { pdf } = await import("@react-pdf/renderer");
      const { MinimalistPDF } = await import("@/components/CV/MinimalistPDF");
      const blob = await pdf(<MinimalistPDF data={cvData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cvData.personal.name.replace(/\s+/g, "_")}_CV_Minimalist.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate Minimalist PDF.");
    }
  };

  const showContactInfo = true;

  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand/20">
      <Navigation 
        onDownloadSidebar={handleDownloadSidebar} 
        onDownloadMinimalist={handleDownloadMinimalist} 
      />

      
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

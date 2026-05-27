"use client";

import { useState } from "react";

import { Contact } from "@/components/CV/Contact";
import { Experience } from "@/components/CV/Experience";
import { FeaturedProjects } from "@/components/CV/FeaturedProjects";
import { Footer } from "@/components/CV/Footer";
import { HeroSection } from "@/components/CV/HeroSection";
import { Navigation } from "@/components/CV/Navigation";
import { ProfessionalSummary } from "@/components/CV/ProfessionalSummary";
import { ScrollToTop } from "@/components/CV/ScrollToTop";
import { Skills } from "@/components/CV/Skills";
import type { CVDocumentData } from "@/lib/cv-schema";

interface CVPageClientProps {
  data: CVDocumentData;
}

export function CVPageClient({ data }: CVPageClientProps) {
  const [isGenerating, setIsGenerating] = useState<"sidebar" | "minimalist" | null>(null);

  const handleDownload = async (variant: "sidebar" | "minimalist") => {
    try {
      setIsGenerating(variant);

      const { pdf } = await import("@react-pdf/renderer");

      if (variant === "sidebar") {
        const { CVDocument } = await import("@/components/CV/PDFDocument");
        const blob = await pdf(<CVDocument data={data} />).toBlob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${data.personal.name.replace(/\s+/g, "_")}_CV_Sidebar.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        return;
      }

      const { MinimalistPDF } = await import("@/components/CV/MinimalistPDF");
      const blob = await pdf(<MinimalistPDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.personal.name.replace(/\s+/g, "_")}_CV_Minimalist.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate PDF.");
    } finally {
      setIsGenerating(null);
    }
  };

  const showContactInfo = true;

  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand/20">
      <Navigation
        name={data.personal.name}
        onDownloadSidebar={() => void handleDownload("sidebar")}
        onDownloadMinimalist={() => void handleDownload("minimalist")}
        isGenerating={isGenerating}
      />

      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20 pt-24">
        <HeroSection data={data} showContactInfo={showContactInfo} />
        <ProfessionalSummary summary={data.summary} skills={data.skills} />

        <section className="py-20 border-t border-brand-accent/50" id="experience-and-skills">
          <div className="grid lg:grid-cols-12 gap-16">
            <Experience experience={data.experience} education={data.education} />
            <Skills skills={data.skills} />
          </div>
        </section>

        <FeaturedProjects projects={data.projects} />
        <Contact personal={data.personal} showContactInfo={showContactInfo} />
      </main>

      <Footer personal={data.personal} />
      <ScrollToTop />
    </div>
  );
}

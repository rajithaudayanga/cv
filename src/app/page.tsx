import { Navigation } from "@/components/CV/Navigation";
import { HeroSection } from "@/components/CV/HeroSection";
import { ProfessionalSummary } from "@/components/CV/ProfessionalSummary";
import { Experience } from "@/components/CV/Experience";
import { Skills } from "@/components/CV/Skills";
import { FeaturedProjects } from "@/components/CV/FeaturedProjects";
import { Contact } from "@/components/CV/Contact";
import { Footer } from "@/components/CV/Footer";
import { ScrollToTop } from "@/components/CV/ScrollToTop";
export default function CVPage() {
  // We can toggle this based on search parameters or build flags later
  // True matches the "with Phone & Address" specific variations.
  const showContactInfo = true;

  return (
    <>
      <Navigation />
      
      {/* Semantic main tag for better SEO and ATS parsing */}
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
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
    </>
  );
}

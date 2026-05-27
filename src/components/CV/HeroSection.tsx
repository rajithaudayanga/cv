import Image from "next/image";
import { MapPin, Phone, Mail, User } from "lucide-react";

import type { CVDocumentData } from "@/lib/cv-schema";

interface HeroSectionProps {
  data: CVDocumentData;
  showContactInfo?: boolean;
}

export function HeroSection({ data, showContactInfo = true }: HeroSectionProps) {
  const { personal } = data;

  return (
    <section className="relative mb-20 overflow-hidden" data-purpose="hero-section" id="hero">
      <div className="hero-dots absolute inset-0 z-0"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Hero Text Content */}
        <div className="flex-1" data-purpose="hero-content">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-[10px] font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
            OPEN TO TECH LEAD ROLES
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 text-brand-text">
            {personal.name}
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-bold text-brand mb-6">
            {personal.title}
          </h2>
          
          <p className="text-brand-muted text-lg max-w-xl mb-8 leading-relaxed">
            {data.summary}
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-brand-muted">
              <MapPin className="w-4 h-4 text-brand" />
              <span>{personal.contact.location}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-brand-muted">
              <Mail className="w-4 h-4 text-brand" />
              <span>{personal.contact.email}</span>
            </div>
            
            {showContactInfo && (
              <div className="flex items-center gap-2 text-sm text-brand-muted">
                <Phone className="w-4 h-4 text-brand" />
                <span>{personal.contact.phone}</span>
              </div>
            )}
          </div>

          {/* Hero Metrics */}
          <div className="grid grid-cols-3 gap-6 border-t border-brand-accent/50 pt-8" data-purpose="hero-stats">
            <div>
              <p className="text-[10px] uppercase text-brand-muted font-bold mb-1 tracking-widest">Experience</p>
              <h3 className="text-xl font-bold text-brand-text">10+ Years</h3>
            </div>
            <div>
              <p className="text-[10px] uppercase text-brand-muted font-bold mb-1 tracking-widest">Systems Built</p>
              <h3 className="text-xl font-bold text-brand-text">50+ Apps</h3>
            </div>
            <div>
              <p className="text-[10px] uppercase text-brand-muted font-bold mb-1 tracking-widest">Reliability</p>
              <h3 className="text-xl font-bold text-brand-text">99.99%</h3>
            </div>
          </div>
        </div>

        {/* Hero Image Frame */}
        <div className="flex-1 relative w-full md:w-auto" data-purpose="hero-image-container">
          <div className="aspect-square w-full max-w-[380px] mx-auto bg-brand-secondary/50 rounded-[40px] border border-brand-accent/30 p-3 relative group photo-frame-gradient shadow-2xl shadow-black/20 dark:shadow-black/50">
            <div className="absolute -top-4 -right-4 size-24 bg-brand/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 size-32 bg-brand-bg/50 rounded-full blur-3xl"></div>
            <div className="w-full h-full rounded-[32px] overflow-hidden relative border border-brand-accent/50 bg-brand-secondary">
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-brand-secondary">
                {personal.photos.web ? (
                  <Image
                    src={personal.photos.web}
                    alt={personal.name}
                    fill
                    unoptimized
                    className="object-cover rounded-[32px]"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-brand-bg shadow-sm border border-brand-accent flex items-center justify-center mb-4">
                    <User className="w-12 h-12 text-brand-muted" />
                  </div>
                )}
                {!personal.photos.web && (
                  <>
                    <p className="text-brand-muted font-bold uppercase tracking-widest text-[10px] mb-1">Professional Photo</p>
                    <p className="text-brand-muted/70 text-[10px]">Architecting systems since 2014</p>
                  </>
                )}
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/80 via-transparent to-transparent pointer-events-none"></div>
              
              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center gap-3 bg-brand-bg/60 backdrop-blur-lg p-3 rounded-2xl border border-brand-accent shadow-sm transition-all duration-300 group-hover:bg-brand-bg/80">
                  <div className="flex -space-x-1.5">
                    <div className="w-7 h-7 rounded-full border-2 border-brand-bg bg-brand-secondary overflow-hidden flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-brand-muted" />
                    </div>
                    <div className="w-7 h-7 rounded-full border-2 border-brand-bg bg-brand flex items-center justify-center text-[9px] font-bold text-white shadow-sm">+5</div>
                  </div>
                  <div className="text-[11px]">
                    <p className="text-brand-text font-bold leading-tight">Project Lead</p>
                    <p className="text-brand-muted leading-tight">Fortune 500 Companies</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

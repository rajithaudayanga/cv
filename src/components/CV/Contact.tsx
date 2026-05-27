import { Linkedin, Github, Phone, MapPin, Send } from "lucide-react";
import type { CVDocumentData } from "@/lib/cv-schema";

interface ContactProps {
  personal: CVDocumentData["personal"];
  showContactInfo?: boolean;
}

export function Contact({ personal, showContactInfo = true }: ContactProps) {
  return (
    <section className="py-20 border-t border-brand-accent/50" data-purpose="contact-section" id="contact">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div data-purpose="contact-info">
          <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-6 flex items-center gap-2">
            <span className="w-8 h-px bg-brand/30"></span>
            Connect
          </h3>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight text-brand-text">
            Let&apos;s build something <span className="text-brand">together.</span>
          </h2>
          <p className="text-brand-muted text-lg mb-12 leading-relaxed">
            I&apos;m currently open to new roles and high-impact projects. My inbox is always open if you&apos;d like to discuss how I can help your team.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {/* LinkedIn */}
            <a href={`https://${personal.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="bg-brand-secondary/50 p-4 rounded-custom border border-brand-accent/50 flex items-center gap-4 hover:bg-brand-secondary transition-all">
              <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-brand-muted/70 font-bold uppercase">LinkedIn</p>
                <p className="text-sm font-semibold text-brand-text">{personal.contact.linkedin.split('/').pop()}</p>
              </div>
            </a>
            
            {/* GitHub */}
            <a href={`https://${personal.contact.github}`} target="_blank" rel="noopener noreferrer" className="bg-brand-secondary/50 p-4 rounded-custom border border-brand-accent/50 flex items-center gap-4 hover:bg-brand-secondary transition-all">
              <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-brand-muted/70 font-bold uppercase">GitHub</p>
                <p className="text-sm font-semibold text-brand-text">{personal.contact.github.split('/').pop()}</p>
              </div>
            </a>

            {/* Optional Phone/Address from V2 variants */}
            {showContactInfo && (
              <>
                <div className="bg-brand-secondary/50 p-4 rounded-custom border border-brand-accent/50 flex items-center gap-4 hover:bg-brand-secondary transition-all">
                  <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-muted/70 font-bold uppercase">Phone</p>
                    <p className="text-sm font-semibold text-brand-text">{personal.contact.phone}</p>
                  </div>
                </div>
                <div className="bg-brand-secondary/50 p-4 rounded-custom border border-brand-accent/50 flex items-center gap-4 hover:bg-brand-secondary transition-all">
                  <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-muted/70 font-bold uppercase">Address</p>
                    <p className="text-sm font-semibold text-brand-text">{personal.contact.location}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card p-8 rounded-custom border border-brand-accent/50" data-purpose="contact-form-container">
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted/80" htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe" 
                  className="w-full rounded-custom px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all text-brand-text placeholder:text-brand-muted/50" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted/80" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com" 
                  className="w-full rounded-custom px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all text-brand-text placeholder:text-brand-muted/50" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted/80" htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows={4} 
                placeholder="Tell me about your project..." 
                className="w-full rounded-custom px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all text-brand-text placeholder:text-brand-muted/50"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-brand text-white font-bold py-3.5 rounded-custom hover:bg-brand-dark transition-all flex items-center justify-center gap-2 text-base"
            >
              Send Message
              <Send className="w-4 h-4 ml-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

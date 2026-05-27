import { Code2, Github, Linkedin } from "lucide-react";
import type { CVDocumentData } from "@/lib/cv-schema";

interface FooterProps {
  personal: CVDocumentData["personal"];
}

export function Footer({ personal }: FooterProps) {
  return (
    <footer className="py-12 border-t border-brand-accent/50 bg-brand-bg/50" data-purpose="site-footer">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2 text-brand-muted text-xs">
          <div className="w-6 h-6 rounded bg-brand-secondary flex items-center justify-center">
            <Code2 className="w-3 h-3 text-brand-muted/80" />
          </div>
          <span>© {new Date().getFullYear()} {personal.name}. Senior Systems Architect CV.</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href={`https://${personal.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-brand-muted/80 hover:text-brand transition-colors" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={`https://${personal.contact.github}`} target="_blank" rel="noopener noreferrer" className="text-brand-muted/80 hover:text-brand transition-colors" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

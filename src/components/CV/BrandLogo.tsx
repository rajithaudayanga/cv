"use client";

import { Code } from "lucide-react";
import { cvData } from "@/data/cvData";

export function BrandLogo() {
  const { personal } = cvData;
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    // Update URL to remove any hash
    window.history.pushState(null, "", window.location.pathname);
  };

  return (
    <a 
      href="#" 
      onClick={scrollToTop}
      className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
    >
      <div className="w-7 h-7 bg-brand rounded flex items-center justify-center text-white flex-shrink-0">
        <Code className="w-4 h-4" strokeWidth={2.5} />
      </div>
      <span className="font-bold text-lg tracking-tight text-brand-text">{personal.name} CV</span>
    </a>
  );
}

"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { NavLinks } from "./NavLinks";

interface MobileMenuProps {
  onDownloadMinimalist?: () => void;
}

export function MobileMenu({ onDownloadMinimalist }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden flex items-center gap-2">
      <ThemeToggle />
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-brand-muted hover:text-brand transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-brand-bg/95 backdrop-blur-md border-b border-brand-secondary/50 p-4 flex flex-col items-center gap-4 shadow-lg">
          <div className="flex flex-col items-center gap-4 text-sm font-semibold text-brand-text w-full" onClick={() => setIsOpen(false)}>
            <NavLinks />
            <button
              type="button"
              onClick={onDownloadMinimalist}
              className="bg-brand text-white px-8 py-2 w-full text-center rounded-custom hover:bg-brand-dark transition-all mt-4"
            >
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

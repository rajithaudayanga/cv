import { Code } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { BrandLogo } from "./BrandLogo";

export function Navigation() {
  return (
    <nav className="sticky top-0 w-full z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-secondary/50" data-purpose="main-navigation">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <BrandLogo />
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-brand-muted">
          <NavLinks />
          <div className="flex items-center gap-3 ml-4">
            <ThemeToggle />
            <a className="bg-brand text-white px-4 py-1.5 rounded-custom hover:bg-brand-dark transition-all" href="#">
              Download PDF
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <MobileMenu />
        
      </div>
    </nav>
  );
}

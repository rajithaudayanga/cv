import { ThemeToggle } from "./ThemeToggle";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { BrandLogo } from "./BrandLogo";

interface NavigationProps {
  onDownloadSidebar?: () => void;
  onDownloadMinimalist?: () => void;
}

export function Navigation({ onDownloadSidebar, onDownloadMinimalist }: NavigationProps) {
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
            <div className="flex gap-2">
              <button 
                onClick={onDownloadSidebar}
                className="bg-brand-accent/20 text-brand px-3 py-1.5 rounded-custom border border-brand/20 hover:bg-brand/10 transition-all cursor-pointer text-xs"
              >
                Sidebar PDF
              </button>
              <button 
                onClick={onDownloadMinimalist}
                className="bg-brand text-white px-3 py-1.5 rounded-custom hover:bg-brand-dark transition-all cursor-pointer text-xs shadow-sm shadow-brand/20"
              >
                Minimalist PDF
              </button>
            </div>
          </div>
        </div>


        {/* Mobile Navigation */}
        <MobileMenu />
        
      </div>
    </nav>
  );
}

import { ThemeToggle } from "./ThemeToggle";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { BrandLogo } from "./BrandLogo";

interface NavigationProps {
  name: string;
  onDownloadSidebar?: () => void;
  onDownloadMinimalist?: () => void;
  isGenerating?: "sidebar" | "minimalist" | null;
}

export function Navigation({
  name,
  onDownloadSidebar,
  onDownloadMinimalist,
  isGenerating,
}: NavigationProps) {
  return (
    <nav className="sticky top-0 w-full z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-secondary/50" data-purpose="main-navigation">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <BrandLogo name={name} />
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-brand-muted">
          <NavLinks />
          <div className="flex items-center gap-3 ml-4">
            <ThemeToggle />
            <div className="flex gap-2">
              <button 
                onClick={onDownloadSidebar}
                disabled={isGenerating !== null}
                className="bg-brand-accent/20 text-brand px-3 py-1.5 rounded-custom border border-brand/20 hover:bg-brand/10 transition-all cursor-pointer text-xs"
              >
                {isGenerating === "sidebar" ? "Generating..." : "Sidebar PDF"}
              </button>
              <button 
                onClick={onDownloadMinimalist}
                disabled={isGenerating !== null}
                className="bg-brand text-white px-3 py-1.5 rounded-custom hover:bg-brand-dark transition-all cursor-pointer text-xs shadow-sm shadow-brand/20"
              >
                {isGenerating === "minimalist" ? "Generating..." : "Minimalist PDF"}
              </button>
            </div>
          </div>
        </div>


        {/* Mobile Navigation */}
        <MobileMenu onDownloadMinimalist={onDownloadMinimalist} />
        
      </div>
    </nav>
  );
}

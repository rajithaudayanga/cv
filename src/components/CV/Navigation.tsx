import { Code } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  return (
    <nav className="sticky top-0 w-full z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-secondary/50" data-purpose="main-navigation">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand rounded flex items-center justify-center text-white">
            <Code className="w-4 h-4" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-tight text-brand-text">Alex Rivera CV</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-brand-muted">
          <a className="hover:text-brand transition-colors" href="#summary">Summary</a>
          <a className="hover:text-brand transition-colors" href="#experience">Experience</a>
          <a className="hover:text-brand transition-colors" href="#projects">Projects</a>
          <a className="hover:text-brand transition-colors" href="#skills">Skills</a>
          <div className="flex items-center gap-3 ml-4">
            <ThemeToggle />
            <a className="bg-brand text-white px-4 py-1.5 rounded-custom hover:bg-brand-dark transition-all" href="#">
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

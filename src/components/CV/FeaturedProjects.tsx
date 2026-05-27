import { renderCvIcon } from "@/lib/cv-icons";
import type { Project } from "@/lib/cv-schema";

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {

  return (
    <section className="py-20 border-t border-brand-accent/50" data-purpose="featured-projects" id="projects">
      <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-10 flex items-center gap-2">
        <span className="w-8 h-px bg-brand/30"></span>
        Featured Projects
      </h3>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="glass-card p-6 rounded-custom group hover:border-brand/50 transition-all duration-300 flex flex-col h-full">
            <div className="w-10 h-10 bg-brand/10 rounded flex items-center justify-center text-brand mb-4 group-hover:scale-110 transition-transform">
              {renderCvIcon(project.icon, "w-6 h-6")}
            </div>
            <h4 className="text-xl font-bold text-brand-text mb-2">{project.title}</h4>
            <p className="text-brand-muted text-sm mb-4 leading-relaxed flex-grow">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold text-brand uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

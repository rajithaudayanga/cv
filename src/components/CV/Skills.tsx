import { renderCvIcon } from "@/lib/cv-icons";
import type { SkillCategory } from "@/lib/cv-schema";

interface SkillsProps {
  skills: SkillCategory[];
}

export function Skills({ skills: skillCategories }: SkillsProps) {

  return (
    <div className="lg:col-span-4" data-purpose="tech-stack" id="skills">
      <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-10 flex items-center gap-2">
        <span className="w-8 h-px bg-brand/30"></span>
        Comprehensive Skills
      </h3>
      
      <div className="space-y-8">
        {skillCategories.map((category, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-2 mb-4">
              {renderCvIcon(category.icon, "w-4 h-4 text-brand")}
              <h4 className="font-bold text-sm text-brand-text">{category.title}</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="px-2.5 py-1 border border-brand-accent rounded text-xs text-brand-muted bg-brand-secondary">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { Code2, Server, Cloud, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="w-4 h-4 text-brand" />,
    skills: ["Go", "Java", "Python", "TypeScript", "Rust"],
  },
  {
    title: "Frameworks & Runtimes",
    icon: <Server className="w-4 h-4 text-brand" />,
    skills: ["Spring Boot", "Node.js", "Django", "React", "gRPC"],
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-4 h-4 text-brand" />,
    skills: ["AWS (EKS, RDS, S3)", "Kubernetes", "Terraform", "Docker", "GitHub Actions"],
  },
  {
    title: "Data & Infrastructure Tools",
    icon: <Database className="w-4 h-4 text-brand" />,
    skills: ["PostgreSQL", "Redis", "Kafka", "Prometheus", "Elasticsearch"],
  },
];

export function Skills() {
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
              {category.icon}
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

import { Database, Network, ShieldCheck } from "lucide-react";

const projects = [
  {
    title: "High-Throughput Ledger Engine",
    description: "Designed and implemented a double-entry bookkeeping engine handling 50k+ transactions per second with strict eventual consistency guarantees.",
    tags: ["Go", "Kafka", "PostgreSQL"],
    icon: <Database className="w-6 h-6" />,
  },
  {
    title: "Auto-Scaling K8s Operator",
    description: "Built a custom Kubernetes operator to manage stateful application scaling based on business-specific metrics, reducing idle compute costs by 22%.",
    tags: ["Go", "Kubernetes API", "CRDs"],
    icon: <Network className="w-6 h-6" />,
  },
  {
    title: "Secure Gateway Mesh",
    description: "Architected a zero-trust service mesh implementation for a multi-region cloud deployment, ensuring encrypted mTLS communication between 200+ microservices.",
    tags: ["Istio", "Envoy", "Terraform"],
    icon: <ShieldCheck className="w-6 h-6" />,
  },
];

export function FeaturedProjects() {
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
              {project.icon}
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

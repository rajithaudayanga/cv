export function ProfessionalSummary() {
  return (
    <section className="py-12 border-t border-brand-accent/50" data-purpose="professional-summary" id="summary">
      <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-6 flex items-center gap-2">
        <span className="w-8 h-px bg-brand/30"></span>
        Professional Summary
      </h3>
      
      <p className="text-brand-text/90 leading-relaxed max-w-4xl text-lg mb-8">
        Passionate about architecting distributed systems that scale effortlessly. Proven track record in optimizing backend performance and implementing robust cloud-native solutions using AWS, Azure, and GCP. I specialize in bridging the gap between complex business requirements and high-performance technical implementations.
      </p>
      
      <div className="flex flex-wrap gap-2">
        {["Kubernetes", "GoLang", "Microservices", "AWS EKS", "Distributed Databases", "Docker", "CI/CD Pipeline"].map((skill) => (
          <span key={skill} className="px-3 py-1 bg-brand-secondary rounded text-xs font-medium text-brand-muted border border-brand-accent">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

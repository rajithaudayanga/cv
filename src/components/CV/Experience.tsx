const jobs = [
  {
    title: "Staff Software Engineer",
    company: "TechCorp Solutions",
    period: "2020 - Present",
    bullets: [
      "Led the architectural redesign of core payment processing engine, improving throughput by 40%.",
      "Mentored a team of 12 backend engineers across 3 geographic locations.",
      "Implemented automated security scanning for all CI/CD pipelines.",
    ],
  },
  {
    title: "Senior Backend Engineer",
    company: "CloudScale Analytics",
    period: "2016 - 2020",
    bullets: [
      "Implemented real-time data ingestion pipelines using Go and Kafka.",
      "Reduced cloud infrastructure costs by 30% through Kubernetes node optimization and spot instance strategy.",
    ],
  },
  {
    title: "Software Engineer",
    company: "StartUp Inc",
    period: "2013 - 2016",
    bullets: [
      "Developed full-stack web applications using Python/Django and PostgreSQL.",
      "Orchestrated initial migration from monolith to microservices to support rapid user growth.",
    ],
  },
];

const education = [
  {
    degree: "M.S. in Computer Science",
    school: "Stanford University",
    year: "Class of 2013",
  },
  {
    degree: "B.S. in Software Engineering",
    school: "University of California, Berkeley",
    year: "Class of 2011",
  },
];

export function Experience() {
  return (
    <div className="lg:col-span-8" data-purpose="career-history">
      <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-10 flex items-center gap-2">
        <span className="w-8 h-px bg-brand/30"></span>
        Experience
      </h3>
      
      <div className="relative pl-8 space-y-12">
        <div className="timeline-line absolute left-0 top-2 bottom-0"></div>
        
        {jobs.map((job, index) => (
          <div key={index} className="relative">
            <div className={`absolute -left-[36px] top-1 w-5 h-5 rounded-full bg-brand-bg border-4 ${index === 0 ? 'border-brand' : 'border-brand-accent'} z-10`}></div>
            <div className="relative overflow-hidden">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                  <h4 className="text-xl font-bold text-brand-text">{job.title}</h4>
                  <p className="text-brand font-semibold">{job.company}</p>
                </div>
                <span className="bg-brand-secondary text-brand-muted text-[10px] font-bold px-2 py-1 rounded uppercase border border-brand-accent">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-3 text-brand-muted text-sm list-disc pl-4 leading-relaxed">
                {job.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Education Section embedded in the Experience column as per design */}
      <div className="mt-20" id="education">
        <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-10 flex items-center gap-2">
          <span className="w-8 h-px bg-brand/30"></span>
          Education
        </h3>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div key={idx} className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <h4 className="text-lg font-bold text-brand-text">{edu.degree}</h4>
                <p className="text-brand font-semibold">{edu.school}</p>
              </div>
              <span className="text-brand-muted/80 text-sm font-medium">{edu.year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

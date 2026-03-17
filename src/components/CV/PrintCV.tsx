"use client";

import React from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Briefcase, User } from "lucide-react";

const education = [
  {
    degree: "M.S. in Computer Science",
    school: "Stanford University",
    year: "2011 - 2013",
  },
  {
    degree: "B.S. in Software Engineering",
    school: "University of California, Berkeley",
    year: "2007 - 2011",
  },
];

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
      "Reduced cloud infrastructure costs by 30% through Kubernetes node optimization.",
    ],
  },
  {
    title: "Software Engineer",
    company: "StartUp Inc",
    period: "2013 - 2016",
    bullets: [
      "Developed full-stack web applications using Python/Django and PostgreSQL.",
      "Orchestrated initial migration from monolith to microservices.",
    ],
  },
];

const skillCategories = [
  {
    title: "Languages",
    skills: ["Go", "Java", "Python", "TypeScript", "Rust"],
  },
  {
    title: "Frameworks & Runtimes",
    skills: ["Spring Boot", "Node.js", "Django", "React", "gRPC"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Kubernetes", "Terraform", "Docker", "CI/CD"],
  },
];

export const PrintCV = React.forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className="bg-white text-slate-900 font-sans print:p-0 w-[210mm] min-h-[297mm] mx-auto shadow-xl print:shadow-none">
      <style dangerouslySetInnerHTML={{ __html: `
        @page {
          size: A4;
          margin: 0;
        }
        @media print {
          body { -webkit-print-color-adjust: exact; }
          .no-print { display: none !important; }
        }
      `}} />
      
      <div className="flex min-h-[297mm]">
        {/* Left Column (Sidebar) - 30% width */}
        <div className="w-[32%] bg-[#F9FAFB] border-r border-[#E5E7EB] p-8 flex flex-col gap-8">
          {/* Profile Header Block */}
          <div className="flex flex-col gap-4">
             <div className="w-24 h-24 bg-[#E5E7EB] rounded-2xl flex items-center justify-center border border-[#D1D5DB]">
                <User className="w-12 h-12 text-[#9CA3AF]" />
             </div>
             <div>
                <h1 className="text-2xl font-black tracking-tight text-[#2563EB] leading-none mb-1">Alex Rivera</h1>
                <p className="text-[10px] font-extrabold text-[#111827] uppercase tracking-[0.1em]">Senior Tech Lead</p>
             </div>
          </div>

          {/* Contact Section */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B7280] mb-5">Contact</h3>
            <ul className="space-y-4 text-[11px] text-[#4B5563] font-medium">
              <li className="flex items-center gap-3">
                <div className="text-[#2563EB]"><Mail className="w-4 h-4" /></div>
                <span>hello@alexrivera.dev</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#2563EB]"><Phone className="w-4 h-4" /></div>
                <span>+1 (555) 000-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#2563EB]"><MapPin className="w-4 h-4" /></div>
                <span>San Francisco, CA</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#2563EB]"><Linkedin className="w-4 h-4" /></div>
                <span>/in/alex-rivera</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#2563EB]"><Github className="w-4 h-4" /></div>
                <span>@arivera-dev</span>
              </li>
            </ul>
          </section>

          {/* Technical Expertise */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B7280] mb-5">Expertise</h3>
            <div className="space-y-5">
              {skillCategories.map((cat, idx) => (
                <div key={idx}>
                  <h4 className="text-[9px] font-bold text-[#9CA3AF] uppercase mb-2 tracking-widest">{cat.title}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map(s => (
                      <span key={s} className="text-[10px] bg-[#F3F4F6] text-[#374151] px-2 py-0.5 rounded-md font-semibold border border-[#E5E7EB]">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B7280] mb-5">Education</h3>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <p className="text-[11px] font-bold text-[#111827] leading-tight">{edu.degree}</p>
                  <p className="text-[10px] text-[#2563EB] font-bold mt-0.5">{edu.school}</p>
                  <p className="text-[9px] text-[#9CA3AF] font-bold uppercase mt-1">{edu.year}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (Main Content) - 70% width */}
        <div className="w-[68%] p-10 flex flex-col gap-10">
          {/* Summary Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
               <div className="text-[#2563EB]"><User className="w-5 h-5" strokeWidth={2.5} /></div>
               <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#111827]">Professional Summary</h3>
            </div>
            <p className="text-[#4B5563] text-xs leading-[1.7] text-justify">
              Passionate about architecting distributed systems that scale effortlessly. 10+ years of experience architecting high-performance cloud infrastructure and distributed systems. Expert in scaling backend services to millions of concurrent users and bridging the gap between complex business requirements and high-performance technical implementations.
            </p>
          </section>

          {/* Experience Section */}
          <section>
            <div className="flex items-center gap-3 mb-8">
               <div className="text-[#2563EB]"><Briefcase className="w-5 h-5" strokeWidth={2.5} /></div>
               <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#111827]">Professional Experience</h3>
            </div>
            
            <div className="relative pl-6 space-y-10 border-l border-[#E5E7EB]">
              {jobs.map((job, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB]"></div>
                  
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-[13px] font-black text-[#111827] leading-none mb-1">{job.title}</h4>
                      <p className="text-[11px] text-[#2563EB] font-bold">{job.company}</p>
                    </div>
                    <span className="text-[9px] font-black text-[#9CA3AF] uppercase tracking-wider">{job.period}</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-[#4B5563] leading-normal">
                    {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education - Alt placement (optional if sidebar too full) or extra info */}
          <section className="mt-auto border-t border-[#F3F4F6] pt-6">
            <div className="flex items-center justify-between text-[8px] text-[#9CA3AF] font-bold uppercase tracking-widest">
                <span>San Francisco, California</span>
                <span>Generated by Alex Rivera CV Portfolio</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
});

PrintCV.displayName = "PrintCV";

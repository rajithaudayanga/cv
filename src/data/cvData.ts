import { Code2, Server, Cloud, Database, Network, ShieldCheck } from "lucide-react";
import React from "react";

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface Job {
  title: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface SkillCategory {
  title: string;
  icon?: React.ReactNode;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  icon?: React.ReactNode;
}

export interface PhotoConfig {
  web: string;
  print: string;
}

export interface CVData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    photos: PhotoConfig;
    contact: ContactInfo;
  };
  summary: string;
  experience: Job[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
}

export const cvData: CVData = {
  personal: {
    name: "Alex Rivera",
    title: "Senior Software Engineer & Systems Architect",
    tagline: "Senior Tech Lead",
    photos: {
      web: "/photos/profile-web.jpg", // Path to web-optimized photo
      print: "/photos/profile-print.jpg", // Path to high-res print photo
    },
    contact: {
      email: "hello@alexrivera.dev",
      phone: "+1 (555) 000-0000",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/alex-rivera",
      github: "github.com/arivera-dev",
    },
  },
  summary: "Passionate about architecting distributed systems that scale effortlessly. 10+ years of experience architecting high-performance cloud infrastructure and distributed systems. Expert in scaling backend services to millions of concurrent users and bridging the gap between complex business requirements and high-performance technical implementations.",
  experience: [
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
  ],
  education: [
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
  ],
  skills: [
    {
      title: "Languages",
      icon: React.createElement(Code2, { className: "w-4 h-4 text-brand" }),
      skills: ["Go", "Java", "Python", "TypeScript", "Rust"],
    },
    {
      title: "Frameworks & Runtimes",
      icon: React.createElement(Server, { className: "w-4 h-4 text-brand" }),
      skills: ["Spring Boot", "Node.js", "Django", "React", "gRPC"],
    },
    {
      title: "Cloud & DevOps",
      icon: React.createElement(Cloud, { className: "w-4 h-4 text-brand" }),
      skills: ["AWS (EKS, RDS, S3)", "Kubernetes", "Terraform", "Docker", "GitHub Actions"],
    },
    {
      title: "Data & Infrastructure Tools",
      icon: React.createElement(Database, { className: "w-4 h-4 text-brand" }),
      skills: ["PostgreSQL", "Redis", "Kafka", "Prometheus", "Elasticsearch"],
    },
  ],
  projects: [
    {
      title: "High-Throughput Ledger Engine",
      description: "Designed and implemented a double-entry bookkeeping engine handling 50k+ transactions per second with strict eventual consistency guarantees.",
      tags: ["Go", "Kafka", "PostgreSQL"],
      icon: React.createElement(Database, { className: "w-6 h-6" }),
    },
    {
      title: "Auto-Scaling K8s Operator",
      description: "Built a custom Kubernetes operator to manage stateful application scaling based on business-specific metrics, reducing idle compute costs by 22%.",
      tags: ["Go", "Kubernetes API", "CRDs"],
      icon: React.createElement(Network, { className: "w-6 h-6" }),
    },
    {
      title: "Secure Gateway Mesh",
      description: "Architected a zero-trust service mesh implementation for a multi-region cloud deployment, ensuring encrypted mTLS communication between 200+ microservices.",
      tags: ["Istio", "Envoy", "Terraform"],
      icon: React.createElement(ShieldCheck, { className: "w-6 h-6" }),
    },
  ],
};

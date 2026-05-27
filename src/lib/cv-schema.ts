import { z } from "zod";

export const cvIconKeys = [
  "code2",
  "server",
  "cloud",
  "database",
  "network",
  "shieldCheck",
] as const;

export type CVIconKey = (typeof cvIconKeys)[number];

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface PhotoConfig {
  web: string;
  print: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  path: string;
  contentType: string;
  size: number;
  createdAt: string;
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
  icon: CVIconKey;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: CVIconKey;
}

export interface HeroMetric {
  label: string;
  value: string;
}

export interface CVDocumentData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    photos: PhotoConfig;
    contact: ContactInfo;
  };
  summary: string;
  heroMetrics: HeroMetric[];
  experience: Job[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  media: MediaAsset[];
  updatedAt?: string;
  publishedAt?: string;
}

const cvDocumentSchema = z.object({
  personal: z.object({
    name: z.string(),
    title: z.string(),
    tagline: z.string(),
    photos: z.object({
      web: z.string(),
      print: z.string(),
    }),
    contact: z.object({
      email: z.string(),
      phone: z.string(),
      location: z.string(),
      linkedin: z.string(),
      github: z.string(),
    }),
  }),
  summary: z.string(),
  heroMetrics: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    }),
  ),
  experience: z.array(
    z.object({
      title: z.string(),
      company: z.string(),
      period: z.string(),
      bullets: z.array(z.string()),
    }),
  ),
  education: z.array(
    z.object({
      degree: z.string(),
      school: z.string(),
      year: z.string(),
    }),
  ),
  skills: z.array(
    z.object({
      title: z.string(),
      icon: z.enum(cvIconKeys),
      skills: z.array(z.string()),
    }),
  ),
  projects: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      icon: z.enum(cvIconKeys),
    }),
  ),
  media: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      url: z.string(),
      path: z.string(),
      contentType: z.string(),
      size: z.number(),
      createdAt: z.string(),
    }),
  ),
  updatedAt: z.string().optional(),
  publishedAt: z.string().optional(),
});

export const seedCvDocument: CVDocumentData = {
  personal: {
    name: "Alex Rivera",
    title: "Senior Software Engineer & Systems Architect",
    tagline: "Senior Tech Lead",
    photos: {
      web: "/photos/profile.png",
      print: "/photos/profile.png",
    },
    contact: {
      email: "hello@alexrivera.dev",
      phone: "+1 (555) 000-0000",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/alex-rivera",
      github: "github.com/arivera-dev",
    },
  },
  summary:
    "Passionate about architecting distributed systems that scale effortlessly. 10+ years of experience architecting high-performance cloud infrastructure and distributed systems. Expert in scaling backend services to millions of concurrent users and bridging the gap between complex business requirements and high-performance technical implementations.",
  heroMetrics: [
    { label: "Experience", value: "10+ Years" },
    { label: "Systems Built", value: "50+ Apps" },
    { label: "Reliability", value: "99.99%" },
  ],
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
      icon: "code2",
      skills: ["Go", "Java", "Python", "TypeScript", "Rust"],
    },
    {
      title: "Frameworks & Runtimes",
      icon: "server",
      skills: ["Spring Boot", "Node.js", "Django", "React", "gRPC"],
    },
    {
      title: "Cloud & DevOps",
      icon: "cloud",
      skills: ["AWS (EKS, RDS, S3)", "Kubernetes", "Terraform", "Docker", "GitHub Actions"],
    },
    {
      title: "Data & Infrastructure Tools",
      icon: "database",
      skills: ["PostgreSQL", "Redis", "Kafka", "Prometheus", "Elasticsearch"],
    },
  ],
  projects: [
    {
      title: "High-Throughput Ledger Engine",
      description:
        "Designed and implemented a double-entry bookkeeping engine handling 50k+ transactions per second with strict eventual consistency guarantees.",
      tags: ["Go", "Kafka", "PostgreSQL"],
      icon: "database",
    },
    {
      title: "Auto-Scaling K8s Operator",
      description:
        "Built a custom Kubernetes operator to manage stateful application scaling based on business-specific metrics, reducing idle compute costs by 22%.",
      tags: ["Go", "Kubernetes API", "CRDs"],
      icon: "network",
    },
    {
      title: "Secure Gateway Mesh",
      description:
        "Architected a zero-trust service mesh implementation for a multi-region cloud deployment, ensuring encrypted mTLS communication between 200+ microservices.",
      tags: ["Istio", "Envoy", "Terraform"],
      icon: "shieldCheck",
    },
  ],
  media: [
    {
      id: "profile-photo",
      name: "Profile Photo",
      url: "/photos/profile.png",
      path: "cv-media/profile.png",
      contentType: "image/png",
      size: 0,
      createdAt: "2026-01-01T00:00:00.000Z",
    },
  ],
};

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

function stringValue(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function stringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return [...fallback];
  }

  const normalized = value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return normalized.length > 0 ? normalized : [...fallback];
}

function iconValue(value: unknown, fallback: CVIconKey): CVIconKey {
  return typeof value === "string" && cvIconKeys.includes(value as CVIconKey) ? (value as CVIconKey) : fallback;
}

function cloneMediaAsset(asset: MediaAsset): MediaAsset {
  return {
    id: asset.id,
    name: asset.name,
    url: asset.url,
    path: asset.path,
    contentType: asset.contentType,
    size: asset.size,
    createdAt: asset.createdAt,
  };
}

export function cloneSeedCvDocument(): CVDocumentData {
  return {
    personal: {
      name: seedCvDocument.personal.name,
      title: seedCvDocument.personal.title,
      tagline: seedCvDocument.personal.tagline,
      photos: {
        web: seedCvDocument.personal.photos.web,
        print: seedCvDocument.personal.photos.print,
      },
      contact: {
        email: seedCvDocument.personal.contact.email,
        phone: seedCvDocument.personal.contact.phone,
        location: seedCvDocument.personal.contact.location,
        linkedin: seedCvDocument.personal.contact.linkedin,
        github: seedCvDocument.personal.contact.github,
      },
    },
    summary: seedCvDocument.summary,
    heroMetrics: seedCvDocument.heroMetrics.map((metric) => ({
      label: metric.label,
      value: metric.value,
    })),
    experience: seedCvDocument.experience.map((job) => ({
      title: job.title,
      company: job.company,
      period: job.period,
      bullets: [...job.bullets],
    })),
    education: seedCvDocument.education.map((entry) => ({
      degree: entry.degree,
      school: entry.school,
      year: entry.year,
    })),
    skills: seedCvDocument.skills.map((category) => ({
      title: category.title,
      icon: category.icon,
      skills: [...category.skills],
    })),
    projects: seedCvDocument.projects.map((project) => ({
      title: project.title,
      description: project.description,
      tags: [...project.tags],
      icon: project.icon,
    })),
    media: seedCvDocument.media.map(cloneMediaAsset),
  };
}

export function normalizeCvDocument(input: unknown): CVDocumentData {
  const fallback = cloneSeedCvDocument();
  const source = asRecord(input);
  const personal = asRecord(source.personal);
  const photos = asRecord(personal.photos);
  const contact = asRecord(personal.contact);

  const normalized: CVDocumentData = {
    personal: {
      name: stringValue(personal.name, fallback.personal.name),
      title: stringValue(personal.title, fallback.personal.title),
      tagline: stringValue(personal.tagline, fallback.personal.tagline),
      photos: {
        web: stringValue(photos.web, fallback.personal.photos.web),
        print: stringValue(photos.print, fallback.personal.photos.print),
      },
      contact: {
        email: stringValue(contact.email, fallback.personal.contact.email),
        phone: stringValue(contact.phone, fallback.personal.contact.phone),
        location: stringValue(contact.location, fallback.personal.contact.location),
        linkedin: stringValue(contact.linkedin, fallback.personal.contact.linkedin),
        github: stringValue(contact.github, fallback.personal.contact.github),
      },
    },
    summary: stringValue(source.summary, fallback.summary),
    heroMetrics: Array.isArray(source.heroMetrics)
      ? source.heroMetrics.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.heroMetrics[index] ?? fallback.heroMetrics[fallback.heroMetrics.length - 1];
          return {
            label: stringValue(record.label, base.label),
            value: stringValue(record.value, base.value),
          };
        })
      : fallback.heroMetrics,
    experience: Array.isArray(source.experience)
      ? source.experience.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.experience[index] ?? fallback.experience[fallback.experience.length - 1];
          return {
            title: stringValue(record.title, base.title),
            company: stringValue(record.company, base.company),
            period: stringValue(record.period, base.period),
            bullets: stringArray(record.bullets, base.bullets),
          };
        })
      : fallback.experience,
    education: Array.isArray(source.education)
      ? source.education.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.education[index] ?? fallback.education[fallback.education.length - 1];
          return {
            degree: stringValue(record.degree, base.degree),
            school: stringValue(record.school, base.school),
            year: stringValue(record.year, base.year),
          };
        })
      : fallback.education,
    skills: Array.isArray(source.skills)
      ? source.skills.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.skills[index] ?? fallback.skills[fallback.skills.length - 1];
          return {
            title: stringValue(record.title, base.title),
            icon: iconValue(record.icon, base.icon),
            skills: stringArray(record.skills, base.skills),
          };
        })
      : fallback.skills,
    projects: Array.isArray(source.projects)
      ? source.projects.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.projects[index] ?? fallback.projects[fallback.projects.length - 1];
          return {
            title: stringValue(record.title, base.title),
            description: stringValue(record.description, base.description),
            tags: stringArray(record.tags, base.tags),
            icon: iconValue(record.icon, base.icon),
          };
        })
      : fallback.projects,
    media: Array.isArray(source.media)
      ? source.media.map((entry, index) => {
          const record = asRecord(entry);
          const base = fallback.media[index] ?? fallback.media[0];
          return {
            id: stringValue(record.id, base.id),
            name: stringValue(record.name, base.name),
            url: stringValue(record.url, base.url),
            path: stringValue(record.path, base.path),
            contentType: stringValue(record.contentType, base.contentType),
            size: typeof record.size === "number" ? record.size : base.size,
            createdAt: stringValue(record.createdAt, base.createdAt),
          };
        })
      : fallback.media,
    updatedAt: optionalString(source.updatedAt),
    publishedAt: optionalString(source.publishedAt),
  };

  const parsed = cvDocumentSchema.safeParse(normalized);
  return parsed.success ? parsed.data : fallback;
}

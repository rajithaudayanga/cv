import {
  Cloud,
  Code2,
  Database,
  Network,
  Server,
  ShieldCheck,
} from "lucide-react";

import type { CVIconKey } from "@/lib/cv-schema";

const iconMap = {
  code2: Code2,
  server: Server,
  cloud: Cloud,
  database: Database,
  network: Network,
  shieldCheck: ShieldCheck,
} satisfies Record<CVIconKey, typeof Code2>;

export function renderCvIcon(icon: CVIconKey, className: string) {
  const Icon = iconMap[icon];
  return <Icon className={className} />;
}

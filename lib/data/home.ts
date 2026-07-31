import { HeroData } from "@/lib/types";

export const HERO_DATA: HeroData = {
  title: "I design enterprise software that survives contact with real data.",
  subtitle: "Product Designer with 5+ years shaping AI-powered analytics platforms, data engineering tools, and enterprise SaaS from research to shipped systems.",
  metrics: [
    { value: "5+", label: "Years in product design", note: "B2B SaaS & AI" },
    { value: "10+", label: "Enterprise platforms shipped", note: "Analytics, data tooling, HR" },
    { value: "3", label: "AI-powered products", note: "Decision intelligence, docs, ATS" },
    { value: "0→1", label: "End-to-end ownership", note: "Research through delivery" },
  ],
  panelStats: [
    { label: "adoption_rate", value: "94.2%", trend: "+6.1" },
    { label: "time_to_insight", value: "3m 40s", trend: "-71%" },
    { label: "active_workspaces", value: "1,204", trend: "+18" },
  ]
};

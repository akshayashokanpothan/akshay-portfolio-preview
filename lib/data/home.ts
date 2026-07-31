import { HeroData } from "@/lib/types";

export const HERO_DATA: HeroData = {
  title: "I design complex systems and build working products to validate ideas.",
  subtitle: "I bridge the gap between design and code. Using AI-assisted development, I turn complex requirements into shipped, validated products.",
  metrics: [
    { value: "5+", label: "Years experience", note: "B2B SaaS & enterprise platforms" },
    { value: "10+", label: "Platforms shipped", note: "Analytics, data tooling, HR" },
    { value: "3", label: "AI products built", note: "Designed and developed end-to-end" },
    { value: "0→1", label: "Zero-to-one launches", note: "Led from user research to delivery" },
  ],
  panelStats: [
    { label: "adoption_rate", value: "94.2%", trend: "+6.1" },
    { label: "time_to_insight", value: "3m 40s", trend: "-71%" },
    { label: "active_workspaces", value: "1,204", trend: "+18" },
  ]
};

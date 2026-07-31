import { AIProduct } from "@/lib/types";

export const AI_PRODUCTS: AIProduct[] = [
  {
    id: "fitness-ai",
    heroContent: {
      title: "Fitness AI",
      tagline: "An AI-powered companion that helps beginners with personalized workout planning and meal analysis.",
      role: "Product Designer & AI Builder",
      status: "Live Product",
    },
    overview: {
      description: "An AI-powered companion that helps beginners with personalized workout planning and meal analysis.",
      problem: "Beginners often abandon fitness goals because translating high-level advice into daily, actionable routines is overwhelming. They need affordable, personalized coaching that helps them decide exactly what to do next—not just a tool for tracking past activity.",
    },
    metrics: [],
    technologies: ["Next.js", "Tailwind CSS", "AI APIs"],
    contributions: [
      "Product Strategy",
      "UX/UI Design",
      "AI-assisted Development"
    ],
    links: {
      live: "https://paceai.akshayashokanpothan.com/",
      github: "https://github.com/akshayashokanpothan/fit-ai-assistant"
    },
    videoUrl: "", // TODO: Add real video URL
    posterUrl: "", // TODO: Add real poster URL
    gallery: ["", "", ""] // Placeholder for 3 supporting screenshots
  }
];

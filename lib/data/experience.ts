import { Experience, ProcessStep } from "@/lib/types";

export const PROCESS_STEPS: ProcessStep[] = [
  { step: "Research", detail: "Talk to users, audit the system, find the real constraint." },
  { step: "Define", detail: "Frame the problem in language the business agrees with." },
  { step: "Ideate", detail: "Explore structure before surface flows before pixels." },
  { step: "Prototype", detail: "Build it interactive enough to feel true to test." },
  { step: "Validate", detail: "Test with real users and real edge cases." },
  { step: "Ship", detail: "Hand off with rationale, not just redlines." },
  { step: "Measure", detail: "Track adoption and iterate against outcomes." },
];

export const EXPERIENCE_TIMELINE: Experience[] = [
  {
    company: "IDEO Graphics",
    role: "Design Lead; Experience Design",
    location: "Kochi, Kerala",
    duration: "Oct 26 – Present",
    impact:
      "Leading the design team towards a more mature UX process, with a stronger focus on research, experience strategy, and shipping high-quality products. Building and evolving design systems, hiring and developing design talent, and defining how product experiences should be structured, designed, and presented.",
  },
  {
    company: "DBiz AI",
    role: "Product Designer 2",
    location: "Kochi, Kerala",
    duration: "Aug 25 - Mar 26",
    impact:
      "Own end-to-end design for AI-powered analytics and data engineering products, including FactWeavers AI, AsteraDocs, and Aptive.",
  },
  {
    company: "Innovatily Inc.",
    role: "Product Designer",
    location: "Bangalore, Karnataka",
    duration: "Dec 24 - May 25",
    impact:
      "Led UX for enterprise SaaS tools, translating complex backend logic into workflows non-technical users could operate confidently.",
  },
  {
    company: "Imiot Tech.",
    role: "Lead Product Designer",
    location: "Kannur, Kerala",
    duration: "Jul 22 - Dec 24",
    impact:
      "Led product design across the team's SaaS products, setting design direction and mentoring on design system and interaction decisions.",
  },
  {
    company: "Imiot Tech.",
    role: "Founding Product Designer",
    location: "Kannur, Kerala",
    duration: "Jun 20 - Jul 22",
    impact: "Established the company's earliest design practice, building foundational design systems and shipping early-stage product interfaces across web and mobile.",
  },
];

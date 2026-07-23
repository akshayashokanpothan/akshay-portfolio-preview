import type { Metadata } from "next";
import { QuickbotCaseStudy } from "@/components/case-study/quickbot/QuickbotCaseStudy";

export const metadata: Metadata = {
  title: "Quickbot; Product Design Case Study",
  description:
    "A product design case study on Quickbot, an AI-powered conversational commerce platform helping D2C brands guide shoppers from product discovery to confident purchase decisions — covering customer experience, merchant platform, AI interaction design, and evaluation-phase outcomes.",
  openGraph: {
    title: "Quickbot; Product Design Case Study | Akshay P",
    description:
      "A product design case study on Quickbot, an AI-powered conversational commerce platform for D2C brands — customer experience, merchant platform, AI interaction design, and evaluation-phase outcomes.",
    type: "article",
  },
};

export default function Page() {
  return <QuickbotCaseStudy />;
}

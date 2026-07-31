import { Layers, Boxes, Sparkles, Users } from "lucide-react";
import { Principle } from "@/lib/types";

export const PRINCIPLES: Principle[] = [
  { icon: Layers, title: "Systems over screens", detail: "A screen is one output of a system. Design the system first." },
  { icon: Boxes, title: "Business-driven UX", detail: "Every flow ties back to a metric someone in the room cares about." },
  { icon: Sparkles, title: "Design for clarity", detail: "If it needs a tooltip to explain itself, it needs a redesign." },
  { icon: Users, title: "Fast, honest iteration", detail: "Show rough work early. Precision comes after direction is right." },
];

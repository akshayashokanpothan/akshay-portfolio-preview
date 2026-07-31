"use client";

import React from "react";
import { COLORS, fontBody } from "@/lib/tokens";
import { Hero } from "./Hero";
import { CaseStudies } from "./CaseStudies";
import { AIProducts } from "./AIProducts";
import { OtherWorks } from "./OtherWorks";
import { About } from "./About";
import { DesignPhilosophy } from "./DesignPhilosophy";
import { Experience } from "./Experience";
import { Mentoring } from "./Mentoring";
import { Contact } from "./Contact";

export function HomePage() {
  return (
    <div style={{ background: COLORS.bg, color: COLORS.ink, minHeight: "100vh", fontFamily: fontBody }}>
      <Hero />
      <CaseStudies />
      <AIProducts />
      <OtherWorks />
      <About />
      <DesignPhilosophy />
      <Experience />
      <Mentoring />
      <Contact />
    </div>
  );
}

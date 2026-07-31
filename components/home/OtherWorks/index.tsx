"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/home/ProjectCard";
import { CASE_STUDIES } from "@/lib/data/work/case-studies";

export function OtherWorks() {
  const other = CASE_STUDIES.filter((s) => !s.featured);
  
  if (other.length === 0) return null;

  return (
    <section id="other-work" style={{ paddingBottom: "96px" }}>
      <Container>
        <SectionHeading eyebrow="Other work" title="Additional projects & explorations" maxWidth={560} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 32 }} className="other-work-grid">
          {other.map((s, i) => (
            <ProjectCard study={s} index={i} key={s.slug} compact />
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .other-work-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .other-work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

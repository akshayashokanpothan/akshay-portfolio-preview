"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/home/ProjectCard";
import { CASE_STUDIES } from "@/lib/data/work/case-studies";

export function CaseStudies() {
  const selected = CASE_STUDIES.filter((s) => s.featured);
  const other = CASE_STUDIES.filter((s) => !s.featured);
  return (
    <section id="work" style={{ padding: "96px 0", scrollMarginTop: 80 }}>
      <Container>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
          <SectionHeading
            eyebrow="Selected works"
            title="Systems built for people who make decisions under pressure"
            subtitle="My two primary, in-depth case studies: taken from research through shipped design."
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="work-grid">
          {selected.map((s, i) => (
            <ProjectCard study={s} index={i} key={s.slug} />
          ))}
        </div>

        {other.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <SectionHeading eyebrow="Other work" title="Additional projects & explorations" maxWidth={560} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 32 }} className="other-work-grid">
              {other.map((s, i) => (
                <ProjectCard study={s} index={i} key={s.slug} compact />
              ))}
            </div>
          </div>
        )}
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .other-work-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .other-work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

"use client";

import React from "react";
import { COLORS, fontBody } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_DATA } from "@/lib/data/about";

export function About() {
  return (
    <section id="about" style={{ padding: "80px 0", background: COLORS.surface, scrollMarginTop: 80 }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56 }} className="about-grid">
          <SectionHeading eyebrow="About" title="Product thinking, applied to systems most people never see" />
          <Reveal delay={100}>
            <p style={{ fontFamily: fontBody, fontSize: 17, lineHeight: 1.75, color: COLORS.inkSoft, marginBottom: 28 }}>
              {ABOUT_DATA.text}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
              {ABOUT_DATA.tags.map((t) => (
                <div key={t} style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.ink, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 14px", background: COLORS.white }}>
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

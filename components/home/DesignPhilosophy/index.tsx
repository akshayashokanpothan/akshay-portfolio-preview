"use client";

import React from "react";
import { COLORS, fontDisplay, fontBody } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PRINCIPLES } from "@/lib/data/philosophy";

export function DesignPhilosophy() {
  return (
    <section style={{ padding: "96px 0" }}>
      <Container>
        <SectionHeading eyebrow="Principles" title="What I optimize for, in order" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 44 }} className="principle-grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal delay={i * 80} key={p.title}>
              <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "26px 22px", height: "100%", background: COLORS.white }}>
                <p.icon size={20} color={COLORS.accent} strokeWidth={1.75} style={{ marginBottom: 18 }} />
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 16.5, color: COLORS.ink, margin: "0 0 8px" }}>{p.title}</h3>
                <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.55, color: COLORS.muted, margin: 0 }}>{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .principle-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 520px) {
          .principle-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

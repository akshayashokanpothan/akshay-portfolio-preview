"use client";

import React, { useState } from "react";
import { COLORS, fontDisplay, fontBody, fontMono } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PROCESS_STEPS, EXPERIENCE_TIMELINE } from "@/lib/data/experience";

export function Experience() {
  const [active, setActive] = useState(0);

  return (
    <>
      <section id="process" style={{ padding: "96px 0", scrollMarginTop: 80 }}>
        <Container>
          <SectionHeading eyebrow="How I work" title="A process built around evidence, not assumptions" subtitle="Seven stages I return to on every project: sometimes fast, sometimes slow, always in this order." />
          <Reveal delay={80} style={{ marginTop: 48 }}>
            <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 8 }} className="process-rail">
              {PROCESS_STEPS.map((p, i) => (
                <button
                  key={p.step}
                  onClick={() => setActive(i)}
                  style={{
                    flex: "1 0 auto",
                    minWidth: 120,
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "16px 14px",
                    borderTop: `2px solid ${active === i ? COLORS.accent : COLORS.border}`,
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <div style={{ fontFamily: fontMono, fontSize: 11, color: active === i ? COLORS.accent : COLORS.muted, marginBottom: 8 }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ fontFamily: fontBody, fontSize: 14.5, fontWeight: 500, color: active === i ? COLORS.ink : COLORS.inkSoft }}>{p.step}</div>
                </button>
              ))}
            </div>
            <div style={{ marginTop: 16, background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "24px 28px", minHeight: 84 }}>
              <p style={{ fontFamily: fontBody, fontSize: 16, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0 }}>{PROCESS_STEPS[active].detail}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section style={{ padding: "96px 0", background: COLORS.surface }}>
        <Container>
          <SectionHeading eyebrow="Experience" title="Where I've built this" />
          <div style={{ marginTop: 48, display: "flex", flexDirection: "column" }}>
            {EXPERIENCE_TIMELINE.map((e, i) => (
              <Reveal delay={i * 90} key={`${e.company}-${e.duration}`}>
                <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 24, padding: "26px 0", borderTop: `1px solid ${COLORS.border}` }} className="exp-row">
                  <div style={{ fontFamily: fontMono, fontSize: 13, color: COLORS.muted, paddingTop: 2 }}>
                    <div>{e.duration}</div>
                    <div style={{ color: COLORS.muted, marginTop: 4, fontSize: 11.5 }}>{e.location}</div>
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                      <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 19, color: COLORS.ink, margin: 0 }}>{e.company}</h3>
                      <span style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.accent }}>{e.role}</span>
                    </div>
                    <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0, maxWidth: 620 }}>{e.impact}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
        <style>{`
          @media (max-width: 620px) {
            .exp-row { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}

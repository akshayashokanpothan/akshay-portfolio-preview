"use client";

import React from "react";
import { Mail } from "lucide-react";
import { COLORS, fontDisplay, fontBody, fontMono } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HERO_DATA } from "@/lib/data/home";

function DotGrid() {
  return (
    <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
      <defs>
        <pattern id="dotgrid" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.3" fill={COLORS.borderStrong} />
        </pattern>
        <radialGradient id="fade" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fademask">
          <rect width="100%" height="100%" fill="url(#fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#dotgrid)" mask="url(#fademask)" />
    </svg>
  );
}

function HeroPanel() {
  return (
    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, boxShadow: "0 20px 60px -20px rgba(20,24,28,0.18)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <span style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted }}>workspace_overview</span>
        <div style={{ display: "flex", gap: 6 }}>
          {["#E4E4DE", "#E4E4DE", COLORS.accent].map((c, i) => (
            <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: c, display: "inline-block" }} />
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
        {[62, 88, 40, 74, 96, 55, 30, 70, 84].map((h, i) => (
          <div key={i} style={{ height: 64, display: "flex", alignItems: "flex-end", background: COLORS.surface, borderRadius: 6, padding: 4 }}>
            <div style={{ width: "100%", height: `${h}%`, borderRadius: 3, background: i % 3 === 2 ? COLORS.accent : COLORS.borderStrong }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {HERO_DATA.panelStats.map((r) => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: fontMono, fontSize: 12.5, borderTop: `1px solid ${COLORS.border}`, paddingTop: 10 }}>
            <span style={{ color: COLORS.muted }}>{r.label}</span>
            <span style={{ display: "flex", gap: 10 }}>
              <span style={{ color: COLORS.ink, fontWeight: 500 }}>{r.value}</span>
              <span style={{ color: COLORS.accent }}>{r.trend}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricStrip() {
  return (
    <section>
      <Container>
        <Reveal
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden", background: COLORS.white }}
          className="metric-grid"
        >
          {HERO_DATA.metrics.map((m, i) => (
            <div key={m.label} style={{ padding: "28px 24px", borderLeft: i === 0 ? "none" : `1px solid ${COLORS.border}` }}>
              <div style={{ fontFamily: fontMono, fontSize: 30, fontWeight: 500, color: COLORS.ink, marginBottom: 6 }}>{m.value}</div>
              <div style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.inkSoft, marginBottom: 4 }}>{m.label}</div>
              <div style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted }}>{m.note}</div>
            </div>
          ))}
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 720px) {
          .metric-grid { grid-template-columns: 1fr 1fr !important; }
          .metric-grid > div:nth-child(2n+1) { border-left: none !important; }
        }
      `}</style>
    </section>
  );
}

export function Hero() {
  return (
    <>
      <section id="top" style={{ position: "relative", overflow: "hidden", paddingTop: 88, paddingBottom: 64 }}>
        <DotGrid />
        <Container style={{ position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 56, alignItems: "center" }} className="hero-grid">
            <Reveal>
              <Eyebrow>Product designer · B2B SaaS &amp; AI</Eyebrow>
              <h1
                style={{
                  fontFamily: fontDisplay,
                  fontWeight: 500,
                  fontSize: "clamp(38px, 5.4vw, 68px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.03em",
                  color: COLORS.ink,
                  margin: "0 0 22px",
                  maxWidth: 640,
                }}
              >
                {HERO_DATA.title}
              </h1>
              <p style={{ fontFamily: fontBody, fontSize: 18, lineHeight: 1.6, color: COLORS.muted, maxWidth: 520, marginBottom: 32 }}>
                {HERO_DATA.subtitle}
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Button variant="accent" href="#work">View case studies</Button>
                <Button variant="secondary" href="#contact" icon={Mail}>Get in touch</Button>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <HeroPanel />
            </Reveal>
          </div>
        </Container>
        <style>{`
          @media (max-width: 860px) {
            .hero-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
      <MetricStrip />
    </>
  );
}

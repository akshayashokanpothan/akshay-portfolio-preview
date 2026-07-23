"use client";

import React, { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ArrowDown, LucideIcon } from "lucide-react";
import { COLORS, fontDisplay, fontBody, fontMono } from "@/lib/tokens";
import { useReveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* VisualPlaceholder                                                    */
/* A polished, on-brand "design required" frame - never a fake shot.   */
/* Renders a neutral skeleton structure appropriate to its kind         */
/* (mobile screen, desktop dashboard, diagram, card) instead of a       */
/* plain empty box - no fabricated data or fake product content.       */
/* ------------------------------------------------------------------ */

type PlaceholderFormat = "mobile" | "desktop" | "full" | "half";
type PlaceholderKind = "screen" | "dashboard" | "diagram" | "card";

function inferKind(type: string, format: PlaceholderFormat): PlaceholderKind {
  const t = type.toLowerCase();
  if (t.includes("dashboard") || t.includes("analytics")) return "dashboard";
  if (t.includes("diagram") || t.includes("flow")) return "diagram";
  if (format === "mobile" || t.includes("screen")) return "screen";
  return "card";
}

const bar = (w: string | number, h = 8) => <div style={{ width: w, height: h, borderRadius: 4, background: COLORS.border }} />;

/* Neutral mobile screen skeleton - status bar, header, stacked content blocks */
function MobileSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "14px 12px", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        {bar(28, 6)}
        {bar(20, 6)}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: "50%", background: COLORS.accentSoft, border: `1px solid ${COLORS.border}` }} />
        {bar("50%", 9)}
      </div>
      {[1, 2].map((i) => (
        <div key={i} style={{ borderRadius: 10, background: COLORS.white, border: `1px solid ${COLORS.border}`, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
          {bar("70%", 8)}
          {bar("45%", 7)}
        </div>
      ))}
      <div style={{ marginTop: "auto", borderRadius: 8, background: COLORS.accentSoft, height: 30, border: `1px solid ${COLORS.border}` }} />
    </div>
  );
}

/* Neutral desktop dashboard skeleton - sidebar rail, stat cards, chart block, table rows */
function DashboardSkeleton() {
  return (
    <div style={{ display: "flex", height: "100%", width: "100%" }}>
      <div style={{ width: "18%", minWidth: 60, borderRight: `1px solid ${COLORS.border}`, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 12 }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ height: 7, borderRadius: 4, background: i === 1 ? COLORS.accent : COLORS.border, width: "80%" }} />
        ))}
      </div>
      <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 10, background: COLORS.white, display: "flex", flexDirection: "column", gap: 6 }}>
              {bar("60%", 6)}
              {bar("40%", 10)}
            </div>
          ))}
        </div>
        <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white, padding: 12, flex: 1, display: "flex", alignItems: "flex-end", gap: 5, minHeight: 60 }}>
          {[35, 55, 40, 70, 50, 85, 60, 45, 65, 40].map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2, background: i === 5 ? COLORS.accent : COLORS.borderStrong }} />
          ))}
        </div>
        <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white, padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ display: "flex", gap: 10 }}>
              {bar("20%", 6)}
              {bar("35%", 6)}
              {bar("15%", 6)}
              {bar("15%", 6)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Neutral card skeleton - used for "half" format supporting cards */
function CardSkeleton() {
  return (
    <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, height: "100%" }}>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.accentSoft, border: `1px solid ${COLORS.border}` }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
          {bar(90, 7)}
          {bar(60, 6)}
        </div>
      </div>
      <div style={{ flex: 1, borderRadius: 8, background: COLORS.white, border: `1px solid ${COLORS.border}` }} />
    </div>
  );
}

/* Neutral diagram skeleton - abstract node/connector shapes, no text duplication */
function DiagramSkeleton() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, height: "100%", padding: 20 }}>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <div style={{ width: 54, height: 54, borderRadius: 10, background: i === 1 ? COLORS.accentSoft : COLORS.white, border: `1px solid ${i === 1 ? COLORS.accent : COLORS.border}` }} />
          {i < 2 && <div style={{ width: 20, height: 1.5, background: COLORS.borderStrong }} />}
        </React.Fragment>
      ))}
    </div>
  );
}

function Skeleton({ kind }: { kind: PlaceholderKind }) {
  if (kind === "screen") return <MobileSkeleton />;
  if (kind === "dashboard") return <DashboardSkeleton />;
  if (kind === "diagram") return <DiagramSkeleton />;
  return <CardSkeleton />;
}

export function VisualPlaceholder({
  asset,
  type,
  purpose,
  format = "full",
  aspect,
}: {
  asset: string;
  type: string;
  purpose: string;
  format?: PlaceholderFormat;
  aspect?: string;
}) {
  const isMobile = format === "mobile";
  const defaultAspect = isMobile ? "9 / 17" : format === "half" ? "4 / 3" : "16 / 10";
  const kind = inferKind(type, format);

  return (
    <div style={{ width: isMobile ? "min(100%, 300px)" : "100%", margin: isMobile ? "0 auto" : 0 }}>
      <div
        style={{
          aspectRatio: aspect ?? defaultAspect,
          borderRadius: isMobile ? 28 : 14,
          border: `1px solid ${COLORS.border}`,
          background: COLORS.white,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 16px 40px -26px rgba(20,24,28,0.16)",
        }}
      >
        {!isMobile && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.surface,
            }}
          >
            <div style={{ display: "flex", gap: 5 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.border, display: "inline-block" }} />
              ))}
            </div>
            <span style={{ fontFamily: fontMono, fontSize: 9.5, color: COLORS.muted }}>{asset}</span>
          </div>
        )}
        <div style={{ height: isMobile ? "100%" : "calc(100% - 33px)" }}>
          <Skeleton kind={kind} />
        </div>
        <span
          style={{
            position: "absolute",
            top: isMobile ? 10 : 8,
            right: 10,
            fontFamily: fontMono,
            fontSize: 9,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: COLORS.accent,
            background: COLORS.white,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 5,
            padding: "3px 6px",
          }}
        >
          Design required
        </span>
      </div>
      <div style={{ marginTop: 10, textAlign: isMobile ? "center" : "left" }}>
        <div style={{ fontFamily: fontBody, fontSize: 12.5, fontWeight: 500, color: COLORS.ink }}>{asset}</div>
        <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.muted, lineHeight: 1.5, marginTop: 2 }}>{purpose}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* HeroCompositeVisual                                                  */
/* Bespoke, premium hero treatment - layered "customer assistant" +     */
/* "merchant dashboard" panels, giving the hero the same visual weight  */
/* as a real product shot in FW/AD without fabricating a screenshot.    */
/* ------------------------------------------------------------------ */

export function HeroCompositeVisual({
  asset,
  purpose,
  src,
  srcAlt,
}: {
  asset: string;
  purpose: string;
  /**
   * Once the final Figma-generated hero artwork is exported, pass its path
   * here (e.g. "/projects/quickbot/quickbot-hero.png"). The frame, aspect
   * ratio, radius, and shadow stay identical - only the interior swaps
   * from the interim composite to the real artwork. No layout changes
   * needed elsewhere in the hero.
   */
  src?: string;
  srcAlt?: string;
}) {
  return (
    <div>
      <div
        style={{
          position: "relative",
          aspectRatio: "4 / 3.6",
          borderRadius: 20,
          background: src ? COLORS.white : `linear-gradient(160deg, ${COLORS.accentSoft} 0%, ${COLORS.surface} 55%, ${COLORS.white} 100%)`,
          border: `1px solid ${COLORS.border}`,
          overflow: "hidden",
          boxShadow: "0 30px 70px -30px rgba(20,24,28,0.24)",
        }}
      >
        {src ? (
          /* Final artwork slot - drops into the exact same frame geometry */
          <Image src={src} alt={srcAlt ?? asset} fill priority sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        ) : (
          <>
            {/* ambient accent glow */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-15%",
                right: "-10%",
                width: "60%",
                height: "60%",
                borderRadius: "50%",
                background: COLORS.accent,
                opacity: 0.08,
                filter: "blur(40px)",
              }}
            />

            {/* background layer - merchant intelligence platform sliver */}
            <div
              style={{
                position: "absolute",
                top: "8%",
                right: "6%",
                width: "62%",
                aspectRatio: "16 / 10",
                borderRadius: 12,
                background: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                boxShadow: "0 20px 44px -22px rgba(20,24,28,0.2)",
                overflow: "hidden",
                transform: "rotate(2deg)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surface }}>
                {[0, 1, 2].map((i) => (
                  <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: COLORS.border, display: "inline-block" }} />
                ))}
              </div>
              <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                  {[1, 2, 3].map((i) => (
                    <div key={i} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: 6, display: "flex", flexDirection: "column", gap: 4 }}>
                      {bar("70%", 4)}
                      {bar("45%", 7)}
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 30 }}>
                  {[40, 60, 35, 75, 55, 90, 65].map((h, i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2, background: i === 5 ? COLORS.accent : COLORS.borderStrong }} />
                  ))}
                </div>
              </div>
            </div>

            {/* foreground layer - customer conversational commerce panel */}
            <div
              style={{
                position: "absolute",
                bottom: "6%",
                left: "8%",
                width: "48%",
                aspectRatio: "9 / 16",
                borderRadius: 22,
                background: COLORS.ink,
                padding: 6,
                boxShadow: "0 28px 60px -20px rgba(20,24,28,0.38)",
                transform: "rotate(-2deg)",
              }}
            >
              <div style={{ borderRadius: 16, overflow: "hidden", height: "100%", background: COLORS.white, display: "flex", flexDirection: "column", padding: "12px 10px", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: COLORS.accent }} />
                  {bar("55%", 6)}
                </div>
                <div style={{ alignSelf: "flex-end", maxWidth: "70%", borderRadius: 10, background: COLORS.accentSoft, padding: "6px 8px" }}>
                  {bar("100%", 5)}
                </div>
                <div style={{ maxWidth: "78%", borderRadius: 10, background: COLORS.surface, border: `1px solid ${COLORS.border}`, padding: "6px 8px", display: "flex", flexDirection: "column", gap: 4 }}>
                  {bar("90%", 5)}
                  {bar("60%", 5)}
                </div>
                <div style={{ marginTop: "auto", borderRadius: 8, background: COLORS.accent, height: 22, opacity: 0.9 }} />
              </div>
            </div>

            {/* white-label / brand theming cue - small swatch cluster, bottom-right */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "9%",
                right: "9%",
                display: "flex",
                gap: 5,
                background: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 8,
                padding: "6px 7px",
                boxShadow: "0 10px 24px -14px rgba(20,24,28,0.25)",
              }}
            >
              {[COLORS.accent, COLORS.ink, COLORS.borderStrong].map((c, i) => (
                <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "inline-block" }} />
              ))}
            </div>

            <span
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                fontFamily: fontMono,
                fontSize: 9.5,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: COLORS.accent,
                background: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 5,
                padding: "3px 7px",
              }}
            >
              Design required
            </span>
          </>
        )}
      </div>
      <div style={{ marginTop: 12 }}>
        <div style={{ fontFamily: fontBody, fontSize: 12.5, fontWeight: 500, color: COLORS.ink }}>{asset}</div>
        <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.muted, lineHeight: 1.5, marginTop: 2 }}>{purpose}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Wraps a VisualPlaceholder (or any content) in a mobile phone chassis */
export function DeviceMockup({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "min(100%, 300px)",
        margin: "0 auto",
        borderRadius: 32,
        border: `6px solid ${COLORS.ink}`,
        padding: 8,
        background: COLORS.ink,
        boxShadow: "0 24px 60px -24px rgba(20,24,28,0.28)",
      }}
    >
      <div style={{ borderRadius: 24, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DiagramBlock - horizontal / vertical step flow with arrows          */
/* Used for the experience model, ecosystem, AI loop, merchant journey */
/* ------------------------------------------------------------------ */

export interface DiagramStep {
  label: string;
  detail?: string;
  icon?: LucideIcon;
}

export function DiagramBlock({
  steps,
  direction = "horizontal",
  accentIndex,
}: {
  steps: DiagramStep[];
  direction?: "horizontal" | "vertical";
  accentIndex?: number;
}) {
  const isHorizontal = direction === "horizontal";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: isHorizontal ? "row" : "column",
        alignItems: isHorizontal ? "stretch" : "center",
        gap: 4,
        flexWrap: "wrap",
      }}
      className="diagram-block"
    >
      {steps.map((s, i) => (
        <React.Fragment key={s.label}>
          <JourneyStep step={s} accent={accentIndex === i} />
          {i < steps.length - 1 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.muted,
                minWidth: isHorizontal ? 28 : "auto",
                padding: isHorizontal ? 0 : "2px 0",
              }}
            >
              {isHorizontal ? <ArrowRight size={16} /> : <ArrowDown size={16} />}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export function JourneyStep({ step, accent }: { step: DiagramStep; accent?: boolean }) {
  const Icon = step.icon;
  return (
    <div
      style={{
        flex: "1 1 160px",
        minWidth: 140,
        background: accent ? COLORS.ink : COLORS.white,
        color: accent ? COLORS.bg : COLORS.ink,
        border: `1px solid ${accent ? COLORS.ink : COLORS.border}`,
        borderRadius: 10,
        padding: "16px 16px",
      }}
    >
      {Icon && <Icon size={16} color={accent ? COLORS.bg : COLORS.accent} strokeWidth={1.75} style={{ marginBottom: 8 }} />}
      <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, marginBottom: step.detail ? 4 : 0 }}>{step.label}</div>
      {step.detail && (
        <div style={{ fontFamily: fontBody, fontSize: 12, lineHeight: 1.5, color: accent ? "rgba(250,250,248,0.75)" : COLORS.muted }}>
          {step.detail}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* BeforeAfterComparison                                                */
/* ------------------------------------------------------------------ */

export function BeforeAfterComparison({
  problem,
  observation,
  change,
  outcome,
  beforeVisual,
  afterVisual,
}: {
  problem: string;
  observation: string;
  change: string;
  outcome?: string;
  beforeVisual: { asset: string; purpose: string };
  afterVisual: { asset: string; purpose: string };
}) {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="before-after-grid">
        <div>
          <div style={{ fontFamily: fontMono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>Before</div>
          <VisualPlaceholder asset={beforeVisual.asset} type="UI Screen" purpose={beforeVisual.purpose} format="mobile" />
        </div>
        <div>
          <div style={{ fontFamily: fontMono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.accent, marginBottom: 10 }}>After</div>
          <VisualPlaceholder asset={afterVisual.asset} type="UI Screen" purpose={afterVisual.purpose} format="mobile" />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <IterationRow label="Problem" text={problem} color={COLORS.muted} />
        <IterationRow label="Observation" text={observation} color={COLORS.inkSoft} />
        <IterationRow label="Change" text={change} color={COLORS.accent} />
        {outcome && <IterationRow label="Outcome" text={outcome} color={COLORS.ink} />}
      </div>
      <style>{`
        @media (max-width: 640px) {
          .before-after-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function IterationRow({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12 }} className="iteration-row">
      <span style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em", color, paddingTop: 2 }}>{label}</span>
      <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0 }}>{text}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MetricCard - evaluation-phase outcome, always carries a qualifier   */
/* ------------------------------------------------------------------ */

export function MetricCard({
  value,
  label,
  note,
  delay = 0,
}: {
  value: string;
  label: string;
  note: string;
  delay?: number;
}) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        background: COLORS.white,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: "22px 22px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: `opacity 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      <div style={{ fontFamily: fontMono, fontSize: 26, fontWeight: 500, color: COLORS.accent, marginBottom: 6, letterSpacing: "-0.01em" }}>{value}</div>
      <div style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.ink, marginBottom: 6 }}>{label}</div>
      <div
        style={{
          fontFamily: fontMono,
          fontSize: 10.5,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          color: COLORS.muted,
          background: COLORS.surface,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 6,
          padding: "4px 8px",
          display: "inline-block",
        }}
      >
        {note}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* InsightCard - generic scannable card for research / reflection      */
/* ------------------------------------------------------------------ */

export function InsightCard({
  icon: Icon,
  title,
  children,
  accent,
}: {
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      style={{
        background: accent ? COLORS.accentSoft : COLORS.white,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: "20px 20px",
      }}
    >
      {Icon && <Icon size={18} color={COLORS.accent} strokeWidth={1.75} style={{ marginBottom: 12 }} />}
      <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15, color: COLORS.ink, margin: "0 0 8px" }}>{title}</h4>
      <div style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.6, color: COLORS.inkSoft }}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CaseStudySection - thin wrapper standardising section chrome        */
/* ------------------------------------------------------------------ */

export function CaseStudySection({
  id,
  surface,
  divider,
  children,
}: {
  id: string;
  surface?: boolean;
  /** Only the first section after the hero should carry a hard top border, matching FW/AD. */
  divider?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      style={{
        padding: "72px 0",
        background: surface ? COLORS.surface : "transparent",
        scrollMarginTop: 96,
        borderTop: divider ? `1px solid ${COLORS.border}` : "none",
      }}
    >
      {children}
    </section>
  );
}

/** Plain sub-chapter wrapper for multi-chapter sections (mirrors FW's WorkflowSection pattern):
 *  no independent scroll-spy id, no background of its own - just a hairline separator between
 *  chapters after the first, so the parent CaseStudySection stays one continuous visual block. */
export function CaseStudyChapter({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div style={{ paddingTop: index === 0 ? 0 : 44, marginTop: index === 0 ? 0 : 44, borderTop: index === 0 ? "none" : `1px solid ${COLORS.border}` }}>
      {children}
    </div>
  );
}

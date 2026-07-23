"use client";

import React from "react";
import {
  MessageSquare,
  Users,
  Smartphone,
  Layers,
  Handshake,
  ShoppingBag,
  Compass,
  Sparkles,
  Search,
  Store,
  Boxes,
  Palette,
  Plug,
  BarChart3,
  Target,
  Wrench,
  Rocket,
  LucideIcon,
} from "lucide-react";
import { COLORS, fontDisplay, fontBody, fontMono } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Callout, BackToTop } from "@/components/ui/CaseStudyPrimitives";
import { ReadingProgress, CaseUtilityBar, ScrollSpyTOC, NextProjectCard, TocItem } from "@/components/case-study/shared/CaseStudyChrome";
import {
  VisualPlaceholder,
  HeroCompositeVisual,
  DeviceMockup,
  DiagramBlock,
  BeforeAfterComparison,
  MetricCard,
  InsightCard,
  CaseStudySection,
  CaseStudyChapter,
} from "./QuickbotPrimitives";

/* ------------------------------------------------------------------ */
/* Content - sourced only from the approved Quickbot case study         */
/* ------------------------------------------------------------------ */

const META = {
  name: "Quickbot",
  tagline: "An AI-powered conversational commerce platform helping D2C brands guide shoppers from product discovery to confident purchase decisions.",
  org: "Innovatily",
  timeline: "Dec 2024 – Feb 2025",
  role: "Product Designer",
  roleNote: "Solo design resource",
  readingTime: "13 min read",
};

const SCOPE = ["Customer Experience", "Merchant Platform", "Interaction Design", "Product Strategy", "Technical Collaboration"];

const TOC: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "role", label: "My role" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "strategy", label: "Strategy" },
  { id: "principles", label: "Principles" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "ai-model", label: "AI interaction" },
  { id: "customer-experience", label: "Customer experience" },
  { id: "merchant-journey", label: "Merchant journey" },
  { id: "merchant-platform", label: "Merchant platform" },
  { id: "iterations", label: "Iterations" },
  { id: "technical", label: "Technical collaboration" },
  { id: "testing", label: "Testing & outcomes" },
  { id: "reflection", label: "Reflection" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

function DotGrid() {
  return (
    <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
      <defs>
        <pattern id="qb-dotgrid" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.3" fill={COLORS.borderStrong} />
        </pattern>
        <radialGradient id="qb-fade" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="qb-fademask">
          <rect width="100%" height="100%" fill="url(#qb-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#qb-dotgrid)" mask="url(#qb-fademask)" />
    </svg>
  );
}

function QuickbotHero() {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "40px 0 64px" }}>
      <DotGrid />
      <Container style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 52, alignItems: "center", marginBottom: 40 }} className="hero-top-grid">
          <Reveal>
            <Eyebrow>Product design case study</Eyebrow>
            <h1 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(36px, 5vw, 58px)", lineHeight: 1.04, letterSpacing: "-0.03em", color: COLORS.ink, margin: "0 0 18px" }}>
              {META.name}
            </h1>
            <p style={{ fontFamily: fontBody, fontSize: 17.5, color: COLORS.inkSoft, lineHeight: 1.6, marginBottom: 30, maxWidth: 520 }}>{META.tagline}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden", background: COLORS.border }} className="hero-meta-grid">
              {[
                { label: "Company", value: META.org },
                { label: "Timeline", value: META.timeline },
                { label: "Role", value: META.role, note: META.roleNote },
                { label: "Scope", value: "Customer + Merchant" },
              ].map((m) => (
                <div key={m.label} style={{ padding: "14px 16px", background: COLORS.white }}>
                  <div style={{ fontFamily: fontMono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 6 }}>{m.label}</div>
                  <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, color: COLORS.ink }}>{m.value}</div>
                  {m.note && <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{m.note}</div>}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <HeroCompositeVisual
              asset="Quickbot Hero Visual"
              purpose="Customer assistant + merchant dashboard ecosystem, establishing the dual nature of the product."
            />
          </Reveal>
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .hero-top-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Overview                                                             */
/* ------------------------------------------------------------------ */

function OverviewSection() {
  return (
    <CaseStudySection id="overview" divider>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56 }} className="overview-grid">
          <div>
            <SectionHeading eyebrow="Project overview" title="A conversational layer built on existing D2C infrastructure" maxWidth={560} />
            <Reveal delay={100}>
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
                <p style={{ fontFamily: fontBody, fontSize: 16, lineHeight: 1.75, color: COLORS.inkSoft, margin: 0 }}>
                  D2C brands spend heavily to bring customers to their websites — but once there, shoppers are often
                  left to make decisions alone, without the guidance they&apos;d get from a salesperson in a physical store.
                </p>
                <p style={{ fontFamily: fontBody, fontSize: 16, lineHeight: 1.75, color: COLORS.inkSoft, margin: 0 }}>
                  Quickbot was built to close that gap: a conversational AI assistant that helps customers discover,
                  compare, and buy the right product, while giving merchants a platform to manage, customize, and
                  measure the experience. Rather than replacing a brand&apos;s existing storefront, Quickbot was designed
                  as a conversational commerce layer built on top of a brand&apos;s existing D2C infrastructure —
                  catalogue, checkout, and campaigns included.
                </p>
                <p style={{ fontFamily: fontBody, fontSize: 16, lineHeight: 1.75, color: COLORS.inkSoft, margin: 0 }}>
                  The project spanned two connected surfaces — a customer-facing shopping assistant and a merchant
                  admin platform — plus the integration workflows that tied both into a brand&apos;s existing commerce
                  stack.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>Scope</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {SCOPE.map((s) => (
                    <div key={s} style={{ fontFamily: fontBody, fontSize: 14.5, color: COLORS.inkSoft }}>{s}</div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>Collaboration</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {["Founder", "Engineering / technical team", "Internal stakeholders"].map((c) => (
                    <div key={c} style={{ fontFamily: fontBody, fontSize: 14.5, color: COLORS.inkSoft }}>{c}</div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .overview-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* My Role & Contribution                                               */
/* ------------------------------------------------------------------ */

const OWNERSHIP = [
  "Shaping product strategy discussions around positioning Quickbot as a shopping assistant rather than a support chatbot",
  "Designing the conversational experience — intent capture, follow-up questioning, recommendations, comparison, and assisted checkout",
  "Designing the merchant platform — dashboard, product management, sales analytics, appearance customization, and integration workflows",
  "Working closely with the engineering team from early design stages to validate technical feasibility",
  "Iterating on design decisions based on internal and external usability feedback",
];

function RoleSection() {
  return (
    <CaseStudySection id="role" surface>
      <Container>
        <SectionHeading
          eyebrow="My role & contribution"
          title="Solo design ownership, close technical collaboration"
          subtitle="I was the sole Product Designer on Quickbot, owning design end-to-end across both the customer-facing assistant and the merchant admin platform."
          maxWidth={680}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, marginTop: 44 }} className="role-grid">
          <Reveal delay={80}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>Design ownership</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {OWNERSHIP.map((o) => (
                <div key={o} style={{ borderLeft: `2px solid ${COLORS.border}`, paddingLeft: 14 }}>
                  <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0 }}>{o}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <Callout kind="decision" title="Collaboration & boundaries">
              I collaborated closely with the founder and engineering team throughout, particularly to align design
              decisions with technical constraints — such as preserving each brand&apos;s existing checkout flow rather
              than replacing it. The underlying AI/recommendation engine and backend architecture were owned by the
              technical team; my focus was on how that intelligence surfaced to users through conversation design and
              interface decisions.
            </Callout>
          </Reveal>
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .role-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Business Context & Problem                                          */
/* ------------------------------------------------------------------ */

function ProblemSection() {
  return (
    <CaseStudySection id="problem">
      <Container>
        <SectionHeading
          eyebrow="Business context & problem"
          title="Traffic exists. Guided decision-making doesn't."
          subtitle="Innovatily was exploring AI-powered solutions in marketing and sales to help D2C companies improve customer engagement and conversion."
          maxWidth={700}
        />
        <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="problem-grid">
          <Reveal delay={60}>
            <InsightCard icon={Search} title="Marketplace shopping">
              Broad search, filters, and comparison across many sellers and brands. The user doesn&apos;t know exactly
              what they want yet.
            </InsightCard>
          </Reveal>
          <Reveal delay={120}>
            <InsightCard icon={Store} title="D2C shopping" accent>
              Users often arrive with an interest in a specific brand or category, but that doesn&apos;t eliminate
              decision complexity once they land — they need help choosing within the catalogue, not more options.
            </InsightCard>
          </Reveal>
        </div>
        <Reveal delay={160} style={{ marginTop: 24 }}>
          <ul style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.8, color: COLORS.inkSoft, margin: 0, paddingLeft: 20 }}>
            <li>Similar products create confusion between options</li>
            <li>Comparing products takes manual effort</li>
            <li>There&apos;s no equivalent to a salesperson&apos;s guidance</li>
            <li>Every decision falls entirely on the user, unaided</li>
          </ul>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, marginTop: 16 }}>
            Product information is often available, but customers lack contextual guidance on which option best fits
            their needs.
          </p>
        </Reveal>
        <Reveal delay={200} style={{ marginTop: 32 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
            From support tool to shopping assistant
          </div>
          <DiagramBlock
            steps={[
              { label: "Traditional chatbot", detail: "Support, FAQs, order assistance", icon: MessageSquare },
              { label: "Quickbot", detail: "Discovery, guidance, purchase", icon: Sparkles },
            ]}
            accentIndex={1}
          />
          <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 16, maxWidth: 640 }}>
            The gap wasn&apos;t a missing feature — it was a missing role. Quickbot&apos;s premise was to shift the
            chatbot from a support tool into an active participant in the purchase decision.
          </p>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .problem-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Research & Opportunity                                               */
/* ------------------------------------------------------------------ */

const BRANDS = ["Sleepwell", "Wakefit", "Frido", "Atomberg"];

function ResearchSection() {
  return (
    <CaseStudySection id="research" surface>
      <Container>
        <SectionHeading
          eyebrow="Research & opportunity"
          title="How D2C brands structure — and fail to guide — the shopping experience"
          maxWidth={680}
        />
        <Reveal delay={80} style={{ marginTop: 32 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 14 }}>
            Brands reviewed
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {BRANDS.map((b) => (
              <span
                key={b}
                style={{
                  fontFamily: fontBody,
                  fontSize: 14,
                  color: COLORS.ink,
                  background: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 8,
                  padding: "8px 14px",
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </Reveal>
        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="research-grid">
          <Reveal delay={100}>
            <InsightCard title="Key observation">
              D2C shopping behaviour differs meaningfully from marketplace shopping. D2C users often arrive with an
              interest in a specific brand or category. Instead of needing unlimited choices like marketplaces, they
              usually need help understanding which product within that brand&apos;s catalogue best fits their needs.
            </InsightCard>
          </Reveal>
          <Reveal delay={140}>
            <InsightCard title="Existing chatbot exploration" accent>
              The chatbot experiences reviewed across these D2C websites were primarily focused on customer support,
              FAQs, and order assistance rather than active product discovery and purchase guidance.
            </InsightCard>
          </Reveal>
        </div>
        <Reveal delay={180} style={{ marginTop: 24 }}>
          <Callout kind="insight" title="The opportunity">
            This gap — decision-stage support missing from an already-present product surface (the chatbot) — became
            the starting point for Quickbot: use conversational AI not for support, but for guided product discovery
            and purchase decisions.
          </Callout>
        </Reveal>
        <Reveal delay={220} style={{ marginTop: 32 }}>
          <VisualPlaceholder
            asset="From Marketplace Browsing to Guided D2C Decision Making"
            type="Comparison / Insight Card"
            purpose="Contrast marketplace browsing behaviour vs. brand-committed D2C behaviour."
            format="half"
          />
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .research-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Product Strategy & Positioning                                       */
/* ------------------------------------------------------------------ */

const EXPERIENCE_MODEL = [
  { label: "Discover", detail: "Customer states a need in natural language", icon: Compass },
  { label: "Understand", detail: "Contextual follow-up questions narrow intent", icon: MessageSquare },
  { label: "Compare", detail: "Evaluate a small set of relevant options", icon: Layers },
  { label: "Decide", detail: "Recommendations presented clearly", icon: Target },
  { label: "Purchase", detail: "Checkout without leaving the brand's commerce flow", icon: ShoppingBag },
];

function StrategySection() {
  return (
    <CaseStudySection id="strategy">
      <Container>
        <SectionHeading
          eyebrow="Product strategy & positioning"
          title="A digital salesperson, not a support widget"
          subtitle="Quickbot was positioned as an AI-powered conversational commerce platform — helping D2C brands guide shoppers from product discovery to confident purchase decisions."
          maxWidth={700}
        />
        <Reveal delay={80} style={{ marginTop: 28 }}>
          <p style={{ fontFamily: fontBody, fontSize: 15.5, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 700 }}>
            Rather than functioning as a support tool, Quickbot was designed to act as a digital salesperson —
            understanding what a customer needs, narrowing down relevant options, and helping them move toward a
            decision — the guidance role a knowledgeable in-store salesperson provides offline.
          </p>
        </Reveal>
        <Reveal delay={120} style={{ marginTop: 8 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, margin: "24px 0 14px" }}>
            Why conversational commerce
          </div>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 700 }}>
            Traditional e-commerce puts the burden of navigation on the customer — they need to know which filters to
            apply, which category to browse, which specs matter. Offline shopping works differently: a salesperson
            asks a few questions and narrows things down for the customer. Quickbot was built to recreate that guided
            pattern online, replacing filters and manual browsing with a short, contextual conversation that arrived
            at the same outcome with less effort from the customer.
          </p>
        </Reveal>

        <Reveal delay={160} style={{ marginTop: 40 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
            The experience model
          </div>
          <DiagramBlock steps={EXPERIENCE_MODEL} />
        </Reveal>

        <Reveal delay={200} style={{ marginTop: 32 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 14 }}>
            What this meant strategically
          </div>
          <ul style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.8, color: COLORS.inkSoft, margin: 0, paddingLeft: 20 }}>
            <li>The chatbot needed to shift from reactive (answering questions) to proactive (guiding decisions)</li>
            <li>The experience had to work within a brand&apos;s existing catalogue, checkout, and campaign systems — not replace them</li>
            <li>Because Quickbot would serve multiple D2C brands, the platform needed brand-level customization from the outset</li>
            <li>Quickbot needed to feel native to each brand rather than like an external third-party widget</li>
          </ul>
        </Reveal>

        <Reveal delay={240} style={{ marginTop: 32 }}>
          <VisualPlaceholder
            asset="Support Chatbot vs Shopping Assistant"
            type="Before / After Insight Card"
            purpose="Show the shift from a reactive support chatbot to a proactive shopping assistant."
            format="half"
          />
        </Reveal>
      </Container>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Design Principles                                                    */
/* ------------------------------------------------------------------ */

interface Principle {
  n: string;
  icon: LucideIcon;
  title: string;
  detail: string;
  appliedIn: string;
}

const PRINCIPLES: Principle[] = [
  { n: "01", icon: Smartphone, title: "Mobile-first conversational experience", detail: "Designed with a mobile-first approach, considering the conversational nature of the interaction and how users engage with D2C shopping experiences.", appliedIn: "Chat panel entry, follow-up question flow" },
  { n: "02", icon: Layers, title: "Reduce decision fatigue", detail: "Every design decision aimed to narrow options rather than expand them — asking one relevant question at a time instead of presenting large filter sets upfront.", appliedIn: "Follow-up questions, recommendations, comparison" },
  { n: "03", icon: Handshake, title: "Replicate guided sales assistance", detail: "The tone, pacing, and structure of the conversation were designed to feel like guidance from a knowledgeable salesperson, not a form to fill out.", appliedIn: "Conversational tone, follow-up question design" },
  { n: "04", icon: Boxes, title: "Preserve existing commerce infrastructure", detail: "Quickbot was designed to sit on top of a brand's existing catalogue, checkout, and campaign systems — not replace them.", appliedIn: "Existing checkout handoff, catalogue sync" },
  { n: "05", icon: Palette, title: "Enable multi-brand customization", detail: "Appearance, tone, and branding needed to be configurable while the underlying interaction model stayed consistent.", appliedIn: "Appearance controls, theming, card styling" },
];

function PrinciplesSection() {
  return (
    <CaseStudySection id="principles" surface>
      <Container>
        <SectionHeading eyebrow="Design principles" title="Five principles guided design decisions throughout the project" maxWidth={680} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 44 }} className="principle-grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal delay={i * 70} key={p.n} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "24px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <p.icon size={20} color={COLORS.accent} strokeWidth={1.75} />
                <span style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.muted }}>{p.n}</span>
              </div>
              <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15.5, color: COLORS.ink, margin: "0 0 8px", lineHeight: 1.3 }}>{p.title}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.muted, margin: "0 0 14px" }}>{p.detail}</p>
              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 12, fontFamily: fontBody, fontSize: 12, color: COLORS.accent }}>
                Applied in: {p.appliedIn}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .principle-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .principle-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Quickbot Ecosystem                                                   */
/* ------------------------------------------------------------------ */

function EcosystemSection() {
  return (
    <CaseStudySection id="ecosystem">
      <Container>
        <SectionHeading
          eyebrow="Quickbot ecosystem"
          title="One connected system, not a single interface"
          subtitle="Customer-facing assistant, merchant admin platform, and the integration layer that ties both into a brand's existing commerce stack."
          maxWidth={700}
        />
        <Reveal delay={100} style={{ marginTop: 40 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
            Value flow
          </div>
          <DiagramBlock
            steps={[
              { label: "Customer Assistant", detail: "Discovery, recommendations, checkout", icon: MessageSquare },
              { label: "Commerce Integrations", detail: "Catalogue, checkout, campaigns", icon: Plug },
              { label: "Merchant Intelligence Platform", detail: "Analytics, configuration, insights", icon: BarChart3 },
            ]}
          />
        </Reveal>
        <Reveal delay={160} style={{ marginTop: 28 }}>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 700 }}>
            Merchant configuration shaped what customers experienced. Customer interactions contributed to the
            insights merchants could monitor through the platform. And the integration layer kept both connected
            with the brand&apos;s existing systems.
          </p>
        </Reveal>
        <Reveal delay={200} style={{ marginTop: 32 }}>
          <VisualPlaceholder
            asset="Quickbot Product Landscape / Ecosystem Diagram"
            type="System / Product Ecosystem Diagram"
            purpose="Show the value flow — Customer Assistant → Commerce Integrations → Merchant Intelligence Platform."
            format="full"
          />
        </Reveal>
      </Container>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* AI Interaction Model                                                 */
/* ------------------------------------------------------------------ */

function AIModelSection() {
  return (
    <CaseStudySection id="ai-model" surface>
      <Container>
        <SectionHeading
          eyebrow="AI interaction model"
          title="Understand, guide, recommend"
          subtitle="A lightweight loop describing how the AI shaped the interaction — not the underlying model architecture, which was owned by the technical team."
          maxWidth={700}
        />
        <Reveal delay={100} style={{ marginTop: 40 }}>
          <div style={{ maxWidth: 520 }}>
            <DiagramBlock
              steps={[
                { label: "Understand", detail: "The customer's initial request in natural language", icon: MessageSquare },
                { label: "Guide", detail: "Contextual follow-up questions narrow the request", icon: Compass },
                { label: "Recommend", detail: "Conversation + catalogue data surface relevant products", icon: Sparkles },
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={160} style={{ marginTop: 24 }}>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 700 }}>
            The interaction considered contextual continuity, allowing relevant information collected during the
            conversation to support a smoother purchase journey.
          </p>
        </Reveal>
        <Reveal delay={200} style={{ marginTop: 20 }}>
          <Callout kind="decision" title="Scope of ownership">
            From a design standpoint, the focus was on how this loop felt to the customer — asking one relevant
            question at a time, keeping language conversational rather than form-like, and making it clear why each
            question was being asked. The underlying recommendation logic and model architecture were owned by the
            technical team; design&apos;s role was shaping how that intelligence was surfaced and experienced.
          </Callout>
        </Reveal>
      </Container>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Customer Experience - three chapters under one TOC anchor            */
/* (mirrors FW's WorkflowsSection wrapping multiple WorkflowSection     */
/* sub-blocks under a single scroll-spy id)                             */
/* ------------------------------------------------------------------ */

function CustomerExperienceSection() {
  return (
    <CaseStudySection id="customer-experience">
      <Container>
        <SectionHeading
          eyebrow="Customer experience"
          title="From entry to purchase, without leaving the conversation"
          subtitle="Three chapters: discovery, recommendation, and assisted checkout."
          maxWidth={680}
        />

        <CaseStudyChapter index={0}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 14px" }}>Chapter 1 · Entry & conversational discovery</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="cj-grid">
            <Reveal delay={80}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Entry experience</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 20 }}>
                Quickbot followed a mobile-first approach, starting as a small chat icon on the brand&apos;s website. When
                a user showed intent to engage — or after spending around 10 seconds on the site — Quickbot could
                proactively prompt them: <em>&quot;Do you need any assistance?&quot;</em> This prompt could also carry
                contextual information, referencing relevant previous interactions where available.
              </p>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Starting the conversation</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 12 }}>
                Users could describe what they needed in their own words — no forms, no category trees. A simple
                request like &quot;I need sports shoes&quot; was enough to begin. From there, Quickbot asked contextual
                follow-up questions: category, model/type, size, budget, usage purpose, and comfort-related
                requirements where relevant (for example, users who spend long periods standing).
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Questions were intentionally progressive rather than collecting every preference upfront — Quickbot
                gathered only the information required at each stage to keep the interaction lightweight.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <DeviceMockup>
                <VisualPlaceholder asset="Quickbot Entry State" type="UI Screen" purpose="Collapsed chat icon and proactive prompt after dwell time." format="mobile" />
              </DeviceMockup>
            </Reveal>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 40, marginTop: 44 }} className="cj-grid-rev">
            <Reveal delay={100}>
              <DeviceMockup>
                <VisualPlaceholder asset="Conversational Discovery — Intent & Follow-up Questions" type="UI Screen (sequence)" purpose="Natural-language request followed by progressive follow-up questions." format="mobile" />
              </DeviceMockup>
            </Reveal>
            <Reveal delay={160}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Delivery confidence check</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 16 }}>
                At an appropriate point in the conversation, Quickbot collected the user&apos;s PIN code to check product
                availability, assess delivery feasibility, and provide an estimated delivery timeline. Quickbot would
                then share the expected delivery duration and date, and ask the user to confirm they were comfortable
                proceeding — surfacing availability and delivery expectations before purchase commitment.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 20 }}>
                Users could also revisit or modify preferences during the discovery process instead of restarting the
                conversation.
              </p>
              <VisualPlaceholder asset="Delivery Confidence Check" type="UI Screen" purpose="Availability and delivery expectations surfaced before purchase commitment." format="half" />
            </Reveal>
          </div>

          <Reveal delay={120} style={{ marginTop: 44 }}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
              Conversational decision flow
            </div>
            <DiagramBlock
              direction="horizontal"
              steps={[
                { label: "User need" },
                { label: "AI questions" },
                { label: "Preferences" },
                { label: "Availability" },
                { label: "Recommendation" },
              ]}
            />
          </Reveal>
        </CaseStudyChapter>

        <CaseStudyChapter index={1}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 14px" }}>Chapter 2 · Recommendations, exploration & comparison</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="cj-grid">
            <Reveal delay={80}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Recommendation experience</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 12 }}>
                Once Quickbot had gathered enough context, it presented product recommendations rather than a full
                catalogue listing — typically 3–5 relevant options, with one highlighted as the recommended choice.
                Each showed a product image, key details, price, and key specifications.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Recommendations were generated by combining the customer&apos;s stated preferences with available product
                catalogue information. Brands could also highlight featured products within this set, while keeping
                recommendations aligned with customer intent.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <DeviceMockup>
                <VisualPlaceholder asset="Product Recommendation Screen" type="UI Screen" purpose="3–5 recommended products, one highlighted, with image/price/specs." format="mobile" />
              </DeviceMockup>
            </Reveal>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 40, marginTop: 44 }} className="cj-grid-rev">
            <Reveal delay={100}>
              <DeviceMockup>
                <VisualPlaceholder asset="Product Detail View" type="UI Screen" purpose="Expanded, listing-page-style detail view accessed from a recommendation card." format="mobile" />
              </DeviceMockup>
            </Reveal>
            <Reveal delay={160}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Product exploration</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                From the recommendation set, users could select any product to view more detail — a deeper,
                listing-page-like view with fuller product information, rather than staying limited to the summary
                card shown in the conversation.
              </p>
            </Reveal>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40, marginTop: 44 }} className="cj-grid">
            <Reveal delay={80}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Product comparison</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 12 }}>
                Users could select up to 3 products for a side-by-side comparison, presented in a table format. The
                maximum of 3 products was chosen to keep comparison manageable within the mobile chat experience,
                balancing decision support with cognitive load.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                On mobile, this became a horizontally scrollable comparison — simple attributes shown as checkmarks for
                quick scanning, with detailed text only where an attribute genuinely needed explanation.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <DeviceMockup>
                <VisualPlaceholder asset="Product Comparison (Mobile Scroll)" type="UI Screen" purpose="Up to 3 products compared side-by-side, horizontal scroll, checkmark attributes." format="mobile" />
              </DeviceMockup>
            </Reveal>
          </div>
        </CaseStudyChapter>

        <CaseStudyChapter index={2}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 14px" }}>Chapter 3 · Assisted checkout</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="cj-grid">
            <Reveal delay={80}>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 16 }}>
                Once a customer settled on a product, they could choose to add to cart or buy now. Selecting either
                option moved the customer into Quickbot&apos;s assisted checkout flow — designed to complete the purchase
                transition without leaving the conversational experience.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 16 }}>
                Before payment, Quickbot handled phone number verification via OTP and address confirmation. If a
                customer was already logged into the brand&apos;s website, these steps were skipped, avoiding redundant
                friction for returning or signed-in users.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 16 }}>
                Customers could pay using UPI, card, or net banking. Customers could also explore available vouchers
                and redemption offers before completing payment.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Final checkout connected with the brand&apos;s existing checkout system. After payment, the confirmation
                page and order tracking experience followed the brand&apos;s normal flow — Quickbot didn&apos;t replace what
                came after purchase, only what led up to it.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <DeviceMockup>
                <VisualPlaceholder asset="Assisted Checkout Flow" type="UI Screen (sequence)" purpose="Verification, address confirmation, and payment within the conversational flow." format="mobile" />
              </DeviceMockup>
            </Reveal>
          </div>
          <Reveal delay={180} style={{ marginTop: 40 }}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
              Checkout handoff
            </div>
            <DiagramBlock
              steps={[
                { label: "Quickbot Assisted Checkout", detail: "Verification, address, payment" },
                { label: "Brand's Existing Checkout", detail: "Confirmation & order tracking" },
              ]}
            />
          </Reveal>
        </CaseStudyChapter>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .cj-grid, .cj-grid-rev { grid-template-columns: 1fr !important; }
          .cj-grid-rev > div:first-child { order: 2; }
        }
      `}</style>
    </CaseStudySection>
  );
}


/* ------------------------------------------------------------------ */
/* Merchant Journey & IA                                                */
/* ------------------------------------------------------------------ */

const MERCHANT_IA = [
  { section: "Integrations", stage: "Onboarding & connect catalogue" },
  { section: "Appearance", stage: "Configure brand experience" },
  { section: "Products", stage: "Connect & manage product data" },
  { section: "Dashboard", stage: "Monitor activity" },
  { section: "Sales", stage: "Analyze contribution" },
  { section: "Settings", stage: "Ongoing account / access management" },
];

function MerchantJourneySection() {
  return (
    <CaseStudySection id="merchant-journey" surface>
      <Container>
        <SectionHeading
          eyebrow="Merchant journey & information architecture"
          title="A structural platform, designed around a real brand workflow"
          subtitle="While the customer experience was conversational, the merchant experience was structural — a platform brands used to set up, configure, and monitor Quickbot over time."
          maxWidth={720}
        />
        <Reveal delay={100} style={{ marginTop: 40 }}>
          <DiagramBlock
            steps={[
              { label: "Brand joins Quickbot", icon: Handshake },
              { label: "Integration setup", icon: Plug },
              { label: "Configure experience", icon: Palette },
              { label: "Monitor performance", icon: BarChart3 },
            ]}
          />
          <Callout kind="tradeoff" title="Onboarding ownership">
            Initial integration and onboarding were supported by the Quickbot team, with future plans to enable more
            self-service setup.
          </Callout>
        </Reveal>

        <Reveal delay={140} style={{ marginTop: 40 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="mj-grid">
            <div>
              <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 14 }}>
                The six stages
              </div>
              <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Onboarding & integration setup — connecting Quickbot to the brand's existing product catalogue and commerce systems, supported by the Quickbot team",
                  "Configure brand experience — appearance, tone, and branding to match the merchant's identity",
                  "Connect product data — syncing catalogue, pricing, and stock information",
                  "Monitor activity — tracking customer interactions and day-to-day performance",
                  "Analyze contribution — reviewing dashboard insights on sales and conversion",
                  "Optimize — adjusting product strategy, campaigns, or Quickbot configuration based on insights",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 12 }}>
                    <span style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, minWidth: 18 }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.6, color: COLORS.inkSoft }}>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 14 }}>
                Information architecture
              </div>
              <p style={{ fontFamily: fontBody, fontSize: 13, lineHeight: 1.65, color: COLORS.inkSoft, marginBottom: 14 }}>
                The merchant platform was organized into six sections. These relate to the journey above, though the
                navigation structure wasn&apos;t designed as a literal step-by-step representation of it — merchants
                could move between sections freely.
              </p>
              <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, overflow: "hidden" }}>
                {MERCHANT_IA.map((r, i) => (
                  <div
                    key={r.section}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: "10px 14px",
                      borderTop: i === 0 ? "none" : `1px solid ${COLORS.border}`,
                      background: i % 2 === 0 ? COLORS.white : COLORS.surface,
                    }}
                  >
                    <span style={{ fontFamily: fontBody, fontSize: 13, fontWeight: 500, color: COLORS.ink }}>{r.section}</span>
                    <span style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted, textAlign: "right" }}>{r.stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={220} style={{ marginTop: 32 }}>
          <VisualPlaceholder
            asset="Customer Interactions → Quickbot Insights → Merchant Decisions"
            type="Value Flow Diagram"
            purpose="How customer-side activity feeds merchant-side insight and decision-making."
            format="half"
          />
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 780px) {
          .mj-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Merchant Platform - two chapters under one TOC anchor                */
/* ------------------------------------------------------------------ */

function MerchantPlatformSection() {
  return (
    <CaseStudySection id="merchant-platform">
      <Container>
        <SectionHeading eyebrow="Merchant platform" title="Dashboard, catalogue, and brand configuration in one place" maxWidth={680} />

        <CaseStudyChapter index={0}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 14px" }}>Dashboard & analytics</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="cj-grid">
            <Reveal delay={80}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Dashboard</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 14 }}>
                The dashboard gave merchants an at-a-glance view of Quickbot&apos;s activity: today&apos;s orders, current
                active users, sales graphs (yesterday, weekly, monthly), a recent orders table (username, PIN code,
                order value, payment status, view order), and insights — Quickbot-assisted orders, revenue contribution,
                conversion trends, and most-searched keywords.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Each part of the dashboard answered a question a merchant would naturally ask — &quot;How many orders came
                in today?&quot;, &quot;Is Quickbot actually contributing to revenue?&quot;, &quot;What are customers searching for?&quot;
              </p>
            </Reveal>
            <Reveal delay={140}>
              <VisualPlaceholder asset="Merchant Dashboard" type="UI Screen" purpose="Overview, sales graphs, recent orders table, and insights panel." format="desktop" />
            </Reveal>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 40, marginTop: 44 }} className="cj-grid-rev">
            <Reveal delay={100}>
              <VisualPlaceholder asset="Sales Analytics Screen" type="UI Screen" purpose="Sales overview and Website vs. Quickbot-assisted sales comparison." format="desktop" />
            </Reveal>
            <Reveal delay={160}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Sales analytics</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 14 }}>
                Sales overview by category, week, month, or year; product-wise sales performance; and a Website vs.
                Quickbot-assisted sales comparison graph.
              </p>
              <Callout kind="insight" title="Why this matters">
                The Website vs. Quickbot-assisted sales comparison was a deliberate inclusion — it let merchants see
                Quickbot&apos;s contribution isolated from overall site performance, directly answering the merchant&apos;s
                core question: &quot;is this worth it?&quot;
              </Callout>
            </Reveal>
          </div>
        </CaseStudyChapter>

        <CaseStudyChapter index={1}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 14px" }}>Products, appearance & integrations</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40 }} className="cj-grid">
            <Reveal delay={80}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Products</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 12 }}>
                Product data was synced from the brand&apos;s existing database or API rather than managed independently —
                keeping the brand&apos;s catalogue as the single source of truth. Merchants could view product name, stock
                details, pricing (MRP and selling price), and in-transit status.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Quickbot stays aligned with the brand&apos;s existing product data source. Merchants could also enable
                campaigns for specific products, connecting to whatever platform the brand already used for that
                purpose.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <VisualPlaceholder asset="Products Screen" type="UI Screen" purpose="Synced product data — stock, pricing, in-transit status — and campaign toggle." format="desktop" />
            </Reveal>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 40, marginTop: 44 }} className="cj-grid-rev">
            <Reveal delay={100}>
              <VisualPlaceholder asset="Appearance & Brand Customization Screen" type="UI Screen" purpose="Theme selection, brand color/text customization, card styling options." format="desktop" />
            </Reveal>
            <Reveal delay={160}>
              <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Appearance & brand customization</h4>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 12 }}>
                The goal was to make the assistant feel like a native extension of the brand experience rather than a
                separate third-party tool.
              </p>
              <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
                Quickbot supported white-label customization: 10 default themes plus light and dark mode; brand
                colors and greeting/text customization (additional text requests handled through the Quickbot
                team); card styling with square or rounded corners and configurable radius (4, 8, 12, up to 16); and
                separate festival themes brands could request or apply.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140} style={{ marginTop: 32 }}>
            <VisualPlaceholder
              asset="White-label Customization Before/After"
              type="Comparison / Before-After Visual"
              purpose="How the same Quickbot experience adapts across different D2C brands."
              format="full"
            />
          </Reveal>

          <Reveal delay={180} style={{ marginTop: 44 }}>
            <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink, margin: "0 0 10px" }}>Integrations</h4>
            <p style={{ fontFamily: fontBody, fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkSoft, marginBottom: 20, maxWidth: 700 }}>
              Quickbot connected into a brand&apos;s existing commerce stack rather than replacing any part of it: product
              catalogue/database, checkout platforms, and campaign platforms. Compatibility with platforms like GoKwik
              was considered as part of this approach. WhatsApp integration was identified as a future direction, not
              something built during this project.
            </p>
            <VisualPlaceholder asset="Integrations Screen" type="UI Screen" purpose="Connected systems — catalogue, checkout, campaign platforms — and integration status." format="half" />
          </Reveal>
        </CaseStudyChapter>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .cj-grid, .cj-grid-rev { grid-template-columns: 1fr !important; }
          .cj-grid-rev > div:first-child { order: 2; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Design Iterations                                                    */
/* ------------------------------------------------------------------ */

function IterationsSection() {
  return (
    <CaseStudySection id="iterations" surface>
      <Container>
        <SectionHeading
          eyebrow="Design iterations"
          title="Two usability issues that shaped the final experience"
          subtitle="Both surfaced during internal and external evaluation and drove meaningful design changes."
          maxWidth={700}
        />

        <Reveal delay={80} style={{ marginTop: 40 }}>
          <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, marginBottom: 10 }}>Iteration 01</div>
          <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 20, color: COLORS.ink, margin: "0 0 20px" }}>Editing preferences</h3>
          <BeforeAfterComparison
            problem="Users struggled when they wanted to modify preferences they'd already given earlier in the conversation — there was no clear way to go back without starting over. This created friction because users felt locked into their earlier choices."
            observation="An 'Edit Preferences' action was added inside the chat experience, inspired by familiar interaction patterns such as ChatGPT's mode switching — but some users misread the icon as a share action, since it didn't clearly communicate 'edit' on its own."
            change="The icon was replaced with a text label, and the entire card was made actionable — removing ambiguity about what the control did and making it easier to tap."
            beforeVisual={{ asset: "Edit Preferences — Icon (misread as share)", purpose: "Original icon-based control before iteration." }}
            afterVisual={{ asset: "Edit Preferences — Text Label + Actionable Card", purpose: "Text label and fully actionable card after iteration." }}
          />
        </Reveal>

        <Reveal delay={120} style={{ marginTop: 56 }}>
          <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, marginBottom: 10 }}>Iteration 02</div>
          <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 20, color: COLORS.ink, margin: "0 0 20px" }}>Product detail access</h3>
          <BeforeAfterComparison
            problem="Users were unclear about how to access more detailed product information from within the conversation. This created hesitation at the decision stage because users needed more confidence before choosing a product."
            observation="Product cards existed but didn't clearly signal that more detail was available behind them."
            change="A clearer call-to-action was added, and product cards were made fully clickable, with interaction cues that made the cards feel actionable rather than static."
            beforeVisual={{ asset: "Product Card — Unclear CTA", purpose: "Original card without a clear detail-access affordance." }}
            afterVisual={{ asset: "Product Card — Clear CTA, Clickable", purpose: "Iterated card with clear, clickable affordance." }}
          />
        </Reveal>

        <Reveal delay={160} style={{ marginTop: 44 }}>
          <VisualPlaceholder
            asset="Iteration Pattern — Observed Behaviour → Problem → Design Change → Expected Improvement"
            type="Process / Framework Diagram"
            purpose="The repeatable pattern used to turn evaluation observations into design changes."
            format="full"
          />
        </Reveal>
      </Container>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Technical Collaboration & Constraints                                */
/* ------------------------------------------------------------------ */

function TechnicalSection() {
  return (
    <CaseStudySection id="technical">
      <Container>
        <SectionHeading
          eyebrow="Technical collaboration & constraints"
          title="Feasibility, validated early and continuously"
          subtitle="Design decisions were shaped by close, ongoing collaboration with engineering — not a handoff at the end."
          maxWidth={700}
        />
        <Reveal delay={100} style={{ marginTop: 40 }}>
          <div style={{ maxWidth: 640 }}>
            <DiagramBlock
              steps={[
                { label: "Concept", icon: Compass },
                { label: "Engineering validation", icon: Wrench },
                { label: "Design refinement", icon: Layers },
                { label: "Implementation", icon: Rocket },
              ]}
            />
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18, marginTop: 40 }} className="constraint-grid">
          {[
            { title: "Existing checkout preservation", detail: "Quickbot needed to hand off to each brand's existing checkout system rather than replace it, so the assisted checkout flow had to be designed as a bridge, not a full standalone flow." },
            { title: "Catalogue & database integration", detail: "Recommendations, stock, and pricing depended on syncing with each brand's existing product database/API, accounting for differences in how brands structured their product data." },
            { title: "Multi-brand white-labeling", detail: "Appearance and configuration needed to be flexible while maintaining a consistent core shopping experience." },
            { title: "Solo design ownership", detail: "As the only designer, prioritization was essential: customer-facing flows and core merchant workflows received deeper design focus, while lower-priority admin areas remained at feature-definition level." },
          ].map((c) => (
            <Reveal key={c.title} delay={100}>
              <InsightCard title={c.title}>{c.detail}</InsightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} style={{ marginTop: 32 }}>
          <Callout kind="decision" title="What this meant for design decisions">
            Feasibility conversations directly shaped scope — preserving the existing checkout flow, rather than
            designing a fully independent one, was as much a technical constraint as a product decision, and shaped
            how the Assisted Checkout experience was scoped from the start.
          </Callout>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .constraint-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Testing & Evaluation Outcomes                                        */
/* ------------------------------------------------------------------ */

function TestingSection() {
  return (
    <CaseStudySection id="testing" surface>
      <Container>
        <SectionHeading eyebrow="Testing & evaluation" title="Evaluation phase outcomes" maxWidth={680} />

        <Reveal delay={80} style={{ marginTop: 32 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 14 }}>
            What testing checked for
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }} className="test-grid">
            {[
              "Could users complete product discovery through conversation?",
              "Were recommendations understandable?",
              "Could users compare products effectively?",
              "Could users complete the purchase journey end-to-end?",
            ].map((q, i) => (
              <Reveal key={q} delay={i * 60}>
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "16px 16px", fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.inkSoft, height: "100%" }}>
                  {q}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140} style={{ marginTop: 32 }}>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 720 }}>
            The evaluation helped identify interaction gaps in the shopping journey, particularly around preference
            editing and product detail discoverability. These findings directly informed the design iterations
            described earlier.
          </p>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.75, color: COLORS.inkSoft, maxWidth: 720, marginTop: 12 }}>
            Initial testing showed a purchase completion time of approximately 2–2.30 minutes. Following these
            iterations, the redesigned flow was expected to bring purchase completion time below 2 minutes.
          </p>
        </Reveal>

        <Reveal delay={180} style={{ marginTop: 36 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="metric-grid">
            <MetricCard value="~15%" label="Conversion to purchase" note="Evaluation phase observation" delay={0} />
            <MetricCard value="~20%" label="Increase in purchases" note="POC comparison" delay={80} />
            <MetricCard value="<2 min" label="Expected purchase completion after iteration" note="Expectation, not re-measured" delay={160} />
          </div>
        </Reveal>

        <Reveal delay={220} style={{ marginTop: 28 }}>
          <Callout kind="tradeoff" title="Reading these numbers">
            These figures come from POC-stage testing and evaluation with selected users and D2C platforms — not
            from a full-scale production deployment across multiple brands. Directional signals observed during
            evaluation, not confirmed business-wide revenue impact.
          </Callout>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .test-grid { grid-template-columns: 1fr 1fr !important; }
          .metric-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .test-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Reflection & What's Next                                             */
/* ------------------------------------------------------------------ */

function ReflectionSection() {
  return (
    <CaseStudySection id="reflection">
      <Container>
        <SectionHeading eyebrow="Reflection" title="What I'd improve today, and what's next" maxWidth={680} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 40 }} className="reflection-grid">
          <Reveal delay={80}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
              What I&apos;d improve today
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <InsightCard title="Design system maturity">
                Some admin areas were designed at a feature-definition level rather than fully systemized; a more
                mature design system would have made scaling to new brands and features more consistent.
              </InsightCard>
              <InsightCard title="Deeper white-label customization">
                Appearance controls covered themes, colors, and card styling, but deeper customization (layout
                flexibility, more granular branding controls) could better serve brands with distinct visual
                identities.
              </InsightCard>
              <InsightCard title="Broader scalability">
                Prioritization meant some areas, like Integrations and Settings, stayed at a spec level — a more
                scalable design process would need to address this earlier, not as a byproduct of resourcing
                constraints.
              </InsightCard>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 16 }}>
              What&apos;s next
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <InsightCard icon={MessageSquare} title="WhatsApp conversational commerce" accent>
                Extending the assistant experience into WhatsApp, a channel many D2C customers already use.
              </InsightCard>
              <InsightCard icon={Users} title="Multi-channel shopping assistance" accent>
                Expanding beyond the website to give customers a consistent guided experience across channels.
              </InsightCard>
            </div>
            <p style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted, marginTop: 12 }}>
              These weren&apos;t executed during the project timeline — documented as forward-looking directions
              identified at the time, not delivered features.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180} style={{ marginTop: 40 }}>
          <Callout kind="change" title="A personal learning">
            Designing Quickbot reinforced the importance of balancing user experience ambition with technical
            feasibility. Working closely with engineering early helped turn ideas into practical product decisions.
          </Callout>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .reflection-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CaseStudySection>
  );
}

/* ------------------------------------------------------------------ */
/* Closing                                                              */
/* ------------------------------------------------------------------ */

function ClosingSection() {
  return (
    <section style={{ padding: "80px 0 40px" }}>
      <Container>
        <Reveal style={{ maxWidth: 720 }}>
          <p style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(22px, 2.6vw, 28px)", lineHeight: 1.4, color: COLORS.ink, letterSpacing: "-0.01em" }}>
            Quickbot explored how conversational commerce could bridge the gap between online convenience and
            offline guidance — validated through real evaluation with selected users and D2C platforms, with clear
            signals on where it created value and where it still had room to grow.
          </p>
        </Reveal>
        <Reveal delay={80} style={{ marginTop: 32 }}>
          <VisualPlaceholder
            asset="Closing Visual / Final Screen"
            type="Illustration or Composite"
            purpose="Bookend the hero visual — reinforce the dual customer + merchant system."
            format="full"
          />
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Assembled page                                                       */
/* ------------------------------------------------------------------ */

export function QuickbotCaseStudy() {
  return (
    <div style={{ background: COLORS.bg, color: COLORS.ink, minHeight: "100vh", fontFamily: fontBody }}>
      <ReadingProgress />
      <CaseUtilityBar readingTime={META.readingTime} />
      <QuickbotHero />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "200px 1fr", gap: 0 }} className="body-grid">
        <aside className="toc-col">
          <ScrollSpyTOC items={TOC} />
        </aside>
        <div style={{ minWidth: 0 }}>
          <OverviewSection />
          <RoleSection />
          <ProblemSection />
          <ResearchSection />
          <StrategySection />
          <PrinciplesSection />
          <EcosystemSection />
          <AIModelSection />
          <CustomerExperienceSection />
          <MerchantJourneySection />
          <MerchantPlatformSection />
          <IterationsSection />
          <TechnicalSection />
          <TestingSection />
          <ReflectionSection />
        </div>
      </div>

      <ClosingSection />
      <NextProjectCard title="FactWeavers" tag="AI decision intelligence" href="/work/factweavers" />
      <BackToTop />

      <style>{`
        @media (max-width: 980px) {
          .body-grid { grid-template-columns: 1fr !important; }
          .toc-col { display: none; }
        }
      `}</style>
    </div>
  );
}
